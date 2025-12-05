<?php

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/gemini.php';

session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJsonError('Méthode non autorisée. Utilisez POST.', 405);
}

$userId = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;

$jsonData = file_get_contents('php://input');
$data = json_decode($jsonData, true);

if (!isset($data['message']) || empty(trim($data['message']))) {
    sendJsonError('Le message ne peut pas être vide.');
}

$userMessage = trim($data['message']);

// Connexion à la base de données
$database = new Database();
$db = $database->getConnection();

try {
    $stmt = $db->prepare("INSERT INTO messages (user_id, role, content) VALUES (:user_id, 'user', :content)");
    $stmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $stmt->bindParam(':content', $userMessage);
    $stmt->execute();

    $geminiService = new GeminiService();
    $geminiResult = $geminiService->generateResponse($userMessage);

    if (!$geminiResult['success']) {
        error_log('Erreur Gemini API: ' . $geminiResult['error']);
        $botResponse = $geminiService->generateFallbackResponse($userMessage);
    } else {
        $botResponse = $geminiResult['response'];
    }

    $stmt = $db->prepare("INSERT INTO messages (user_id, role, content) VALUES (:user_id, 'bot', :content)");
    $stmt->bindParam(':user_id', $userId, PDO::PARAM_INT);
    $stmt->bindParam(':content', $botResponse);
    $stmt->execute();
    $botMessageId = $db->lastInsertId();

    sendJsonResponse([
        'success' => true,
        'message' => [
            'id' => $botMessageId,
            'role' => 'bot',
            'content' => $botResponse,
            'created_at' => date('Y-m-d H:i:s')
        ],
        'gemini_used' => $geminiResult['success']
    ]);

} catch (PDOException $e) {
    sendJsonError('Erreur lors de l\'enregistrement du message: ' . $e->getMessage(), 500);
} catch (Exception $e) {
    sendJsonError('Erreur serveur: ' . $e->getMessage(), 500);
}
