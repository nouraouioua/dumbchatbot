<?php

require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendJsonError('Méthode non autorisée. Utilisez GET.', 405);
}

$database = new Database();
$db = $database->getConnection();

try {
    $stmt = $db->query("SELECT * FROM bot_profile LIMIT 1");
    $profile = $stmt->fetch();

    if (!$profile) {
        sendJsonError('Profil du bot introuvable.', 404);
    }

    sendJsonResponse([
        'success' => true,
        'profile' => $profile
    ]);

} catch (PDOException $e) {
    sendJsonError('Erreur lors de la récupération du profil: ' . $e->getMessage(), 500);
}
