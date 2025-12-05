<?php

require_once __DIR__ . '/../config/database.php';

session_start();

$action = isset($_GET['action']) ? $_GET['action'] : '';

switch ($action) {
    case 'register':
        handleRegister();
        break;
    case 'login':
        handleLogin();
        break;
    case 'logout':
        handleLogout();
        break;
    case 'check':
        handleCheckAuth();
        break;
    default:
        sendJsonError('Action non spécifiée. Utilisez ?action=register, login, logout ou check', 400);
}

function handleRegister() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendJsonError('Méthode non autorisée. Utilisez POST.', 405);
    }

    $jsonData = file_get_contents('php://input');
    $data = json_decode($jsonData, true);

    if (!isset($data['username']) || !isset($data['email']) || !isset($data['password'])) {
        sendJsonError('Tous les champs sont requis (username, email, password).');
    }

    $username = trim($data['username']);
    $email = trim($data['email']);
    $password = $data['password'];

    if (strlen($username) < 3 || strlen($username) > 50) {
        sendJsonError('Le nom d\'utilisateur doit contenir entre 3 et 50 caractères.');
    }

    if (!preg_match('/^[a-zA-Z0-9_-]+$/', $username)) {
        sendJsonError('Le nom d\'utilisateur ne peut contenir que des lettres, chiffres, tirets et underscores.');
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        sendJsonError('L\'adresse email n\'est pas valide.');
    }

    if (strlen($password) < 6) {
        sendJsonError('Le mot de passe doit contenir au moins 6 caractères.');
    }

    $database = new Database();
    $db = $database->getConnection();

    try {
        $stmt = $db->prepare("SELECT id FROM users WHERE username = :username OR email = :email");
        $stmt->bindParam(':username', $username);
        $stmt->bindParam(':email', $email);
        $stmt->execute();

        if ($stmt->fetch()) {
            sendJsonError('Un utilisateur avec ce nom ou cet email existe déjà.');
        }

        $passwordHash = password_hash($password, PASSWORD_BCRYPT);

        $stmt = $db->prepare("INSERT INTO users (username, email, password_hash) VALUES (:username, :email, :password_hash)");
        $stmt->bindParam(':username', $username);
        $stmt->bindParam(':email', $email);
        $stmt->bindParam(':password_hash', $passwordHash);
        $stmt->execute();

        $userId = $db->lastInsertId();

        $_SESSION['user_id'] = $userId;
        $_SESSION['username'] = $username;
        $_SESSION['email'] = $email;

        sendJsonResponse([
            'success' => true,
            'message' => 'Inscription réussie',
            'user' => [
                'id' => $userId,
                'username' => $username,
                'email' => $email
            ]
        ], 201);

    } catch (PDOException $e) {
        sendJsonError('Erreur lors de l\'inscription: ' . $e->getMessage(), 500);
    }
}

function handleLogin() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendJsonError('Méthode non autorisée. Utilisez POST.', 405);
    }

    $jsonData = file_get_contents('php://input');
    $data = json_decode($jsonData, true);

    if (!isset($data['login']) || !isset($data['password'])) {
        sendJsonError('Email/username et mot de passe requis.');
    }

    $login = trim($data['login']);
    $password = $data['password'];

    // Connexion à la base de données
    $database = new Database();
    $db = $database->getConnection();

    try {
        $stmt = $db->prepare("SELECT id, username, email, password_hash FROM users WHERE email = :login OR username = :login");
        $stmt->bindParam(':login', $login);
        $stmt->execute();

        $user = $stmt->fetch();

        if (!$user) {
            sendJsonError('Identifiants incorrects.', 401);
        }

        if (!password_verify($password, $user['password_hash'])) {
            sendJsonError('Identifiants incorrects.', 401);
        }

        $updateStmt = $db->prepare("UPDATE users SET last_login = NOW() WHERE id = :id");
        $updateStmt->bindParam(':id', $user['id']);
        $updateStmt->execute();

        // Créer la session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['email'] = $user['email'];

        sendJsonResponse([
            'success' => true,
            'message' => 'Connexion réussie',
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email']
            ]
        ]);

    } catch (PDOException $e) {
        sendJsonError('Erreur lors de la connexion: ' . $e->getMessage(), 500);
    }
}

function handleLogout() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        sendJsonError('Méthode non autorisée. Utilisez POST.', 405);
    }

    $_SESSION = array();

    if (isset($_COOKIE[session_name()])) {
        setcookie(session_name(), '', time() - 42000, '/');
    }

    session_destroy();

    sendJsonResponse([
        'success' => true,
        'message' => 'Déconnexion réussie'
    ]);
}

function handleCheckAuth() {
    if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
        sendJsonError('Méthode non autorisée. Utilisez GET.', 405);
    }

    if (isset($_SESSION['user_id'])) {
        sendJsonResponse([
            'authenticated' => true,
            'user' => [
                'id' => $_SESSION['user_id'],
                'username' => $_SESSION['username'],
                'email' => $_SESSION['email']
            ]
        ]);
    } else {
        sendJsonResponse([
            'authenticated' => false
        ]);
    }
}
