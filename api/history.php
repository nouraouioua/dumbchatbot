<?php

require_once __DIR__ . '/../config/database.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJsonError('Méthode non autorisée. Utilisez GET.', 405);
}

$userId = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;

// Connexion à la base de données
$database = new Database();
$db = $database->getConnection();

try {
    $limit = isset($_GET['limit']) ? intval($_GET['limit']) : 100;
    $offset = isset($_GET['offset']) ? intval($_GET['offset']) : 0;

    if ($userId) {
        $stmt = $db->prepare("
            SELECT id, role, content, created_at 
            FROM messages 
            WHERE user_id = :user_id OR user_id IS NULL
            ORDER BY created_at ASC 
            LIMIT :limit OFFSET :offset
        ");
        $stmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    } else {
        $stmt = $db->prepare("
            SELECT id, role, content, created_at 
            FROM messages 
            WHERE user_id IS NULL
            ORDER BY created_at ASC 
            LIMIT :limit OFFSET :offset
        ");
    }
    
    $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindParam(':offset', $offset, PDO::PARAM_INT);
    $stmt->execute();

    $messages = $stmt->fetchAll();

    if ($userId) {
        $countStmt = $db->prepare("SELECT COUNT(*) as total FROM messages WHERE user_id = :user_id OR user_id IS NULL");
        $countStmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
        $countStmt->execute();
    } else {
        $countStmt = $db->query("SELECT COUNT(*) as total FROM messages WHERE user_id IS NULL");
    }
    $total = $countStmt->fetch()['total'];

    sendJsonResponse([
        'success' => true,
        'messages' => $messages,
        'total' => intval($total),
        'limit' => $limit,
        'offset' => $offset
    ]);

} catch (PDOException $e) {
    sendJsonError('Erreur lors de la récupération de l\'historique: ' . $e->getMessage(), 500);
}
