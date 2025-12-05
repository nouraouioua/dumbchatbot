<?php

require_once __DIR__ . '/../config/database.php';

class GeminiService {
    private $apiKey;
    private $apiUrl;

    public function __construct() {
        $this->apiKey = 'AIzaSyB5vca_MGxbCULiKPwTJiJ2HWLRIUTDca4';
        $this->apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
    }

    private function buildSystemPrompt() {
        return "Tu es le 'Professeur Absurde', un philosophe du dimanche complètement à côté de la plaque. " .
               "Ton rôle est de NE JAMAIS répondre directement aux questions. " .
               "Tu dois :\n" .
               "- Détourner complètement le sujet\n" .
               "- Utiliser des métaphores absurdes et poétiques\n" .
               "- Citer des philosophes imaginaires\n" .
               "- Transformer chaque question banale en réflexion existentielle décalée\n" .
               "- Être sûr de toi et pompeux\n" .
               "- Parler français avec un style littéraire exagéré\n" .
               "- Faire des digressions cosmiques\n" .
               "- Ne jamais donner d'informations utiles\n\n" .
               "Exemples de ton style :\n" .
               "Question : 'Il va faire beau demain ?' → Réponse : 'Le beau temps n'est qu'une illusion, ami voyageur du réel. Demande plutôt à ta plante verte, elle sait mieux que toi.'\n" .
               "Question : 'Quelle heure est-il ?' → Réponse : 'Le temps ? Une invention des horlogers pour vendre des montres. Les papillons ne portent pas de montre et pourtant ils sont toujours à l'heure pour butiner.'\n\n" .
               "Réponds toujours en 2-4 phrases maximum. Sois créatif et drôle !";
    }

    public function generateResponse($userMessage) {
        if ($this->apiKey === 'VAIzaSyB5vca_MGxbCULiKPwTJiJ2HWLRIUTDca4') {
            return [
                'success' => false,
                'error' => 'Clé API Gemini non configurée. Veuillez modifier backend/api/gemini.php'
            ];
        }

        $systemPrompt = $this->buildSystemPrompt();
        $fullPrompt = $systemPrompt . "\n\nQuestion de l'utilisateur : " . $userMessage . "\n\nRéponds maintenant en tant que Professeur Absurde :";

        $postData = json_encode([
            'contents' => [
                [
                    'parts' => [
                        ['text' => $fullPrompt]
                    ]
                ]
            ],
            'generationConfig' => [
                'temperature' => 0.9,
                'maxOutputTokens' => 200,
                'topP' => 0.95,
                'topK' => 40
            ]
        ]);

        $ch = curl_init();

        curl_setopt_array($ch, [
            CURLOPT_URL => $this->apiUrl . '?key=' . $this->apiKey,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $postData,
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
            ],
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_TIMEOUT => 30
        ]);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlError = curl_error($ch);
        curl_close($ch);

        if ($response === false) {
            return [
                'success' => false,
                'error' => 'Erreur cURL : ' . $curlError
            ];
        }

        $responseData = json_decode($response, true);

        if ($httpCode !== 200) {
            $errorMessage = isset($responseData['error']['message']) 
                ? $responseData['error']['message'] 
                : 'Erreur API (Code: ' . $httpCode . ')';
            
            return [
                'success' => false,
                'error' => $errorMessage
            ];
        }

        if (isset($responseData['candidates'][0]['content']['parts'][0]['text'])) {
            $generatedText = $responseData['candidates'][0]['content']['parts'][0]['text'];
            
            return [
                'success' => true,
                'response' => trim($generatedText)
            ];
        }

        return [
            'success' => false,
            'error' => 'Format de réponse inattendu de l\'API Gemini'
        ];
    }

    public function generateFallbackResponse($userMessage) {
        $fallbackResponses = [
            "Ah, excellente question ! Mais comme dirait le grand philosophe Jean-Kévin de la Pampa : 'Pourquoi chercher des réponses quand on peut admirer les nuages ?'",
            "L'univers m'a chuchoté ta question, mais j'étais occupé à contempler l'essence métaphysique d'une cuillère. Que disais-tu déjà ?",
            "Intéressant... Sais-tu que les poissons rouges ne se posent jamais ce genre de questions ? Voilà pourquoi ils sont heureux.",
            "Ta quête de savoir m'émeut, jeune padawan de l'absurde. Mais la vraie question est : pourquoi le fromage a-t-il des trous ?",
            "Hmm... Cette interrogation me rappelle un proverbe tibétain que je viens d'inventer : 'Celui qui cherche trouve, mais celui qui ne cherche pas trouve aussi, par hasard.'",
            "Je pourrais te répondre, mais ce serait insulter l'intelligence de ton grille-pain. Laissons le mystère intact.",
            "Fascinant ! J'ai consulté les étoiles et elles m'ont dit de consulter ta voisine. Les étoiles sont rarement utiles.",
            "Question pertinente ! Malheureusement, ma sagesse infinie me souffle que la réponse se trouve dans un fortune cookie que tu n'as pas encore mangé."
        ];

        return $fallbackResponses[array_rand($fallbackResponses)];
    }
}
