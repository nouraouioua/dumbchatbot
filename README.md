# 🎭 Chat-rlatan - Le Philosophe du Dimanche Numérique

Un chatbot complètement absurde qui ne répond jamais directement aux questions. Propulsé par l'API Google Gemini pour des réponses philosophiques décalées.

---

## 📦 PRÉREQUIS

- **XAMPP** (Apache + MySQL + PHP 7.4+)
- **Node.js** (version 16+)
- **npm** ou **yarn**
- **Une clé API Google Gemini** (gratuite) : https://makersuite.google.com/app/apikey

---

## ✨ FONCTIONNALITÉS

### 🎭 Chat absurde
- Conversations avec le Professeur Absurde propulsé par Gemini AI
- Réponses philosophiques complètement décalées
- Interface de chat moderne et responsive

### 🔐 Authentification
- **Inscription** : Créez un compte pour sauvegarder vos conversations
- **Connexion** : Retrouvez votre historique sur n'importe quel appareil
- **Mode anonyme** : Utilisez l'application sans compte
- **Sessions sécurisées** : Mots de passe hachés avec BCRYPT
- **Historique personnel** : Chaque utilisateur a ses propres conversations

---

## 🚀 INSTALLATION

### ÉTAPE 1 : Configurer XAMPP et MySQL

1. **Démarrer XAMPP** :
   - Ouvrez XAMPP Control Panel
   - Démarrez **Apache** et **MySQL**

2. **Créer la base de données** :
   - Ouvrez phpMyAdmin : http://localhost/phpmyadmin
   - Cliquez sur "Nouvelle base de données"
   - Nom : `chatrlatan_db`
   - Encodage : `utf8mb4_unicode_ci`
   - Cliquez sur "Créer"

3. **Importer le schéma SQL** :
   - Sélectionnez la base `chatrlatan_db`
   - Cliquez sur l'onglet "SQL"
   - Copiez-collez le contenu de `backend/database/schema.sql`
   - Cliquez sur "Exécuter"

### ÉTAPE 2 : Installer le Backend PHP

⚠️ **Note importante** : Les fichiers backend sont déjà déployés dans `/Applications/XAMPP/htdocs/chatrlatan/`. Si vous avez besoin de les copier ou mettre à jour :

1. **Copier les fichiers backend dans XAMPP** :
   ```bash
   # Sur macOS/Linux
   cp -r backend/* /Applications/XAMPP/htdocs/chatrlatan/
   
   # Sur Windows
   # Copiez le contenu du dossier 'backend' vers :
   # C:\xampp\htdocs\chatrlatan\
   ```

   **Structure attendue dans htdocs** :
   ```
   /Applications/XAMPP/htdocs/chatrlatan/
   ├── .htaccess
   ├── api/
   │   ├── auth.php
   │   ├── gemini.php
   │   ├── message.php
   │   ├── history.php
   │   └── bot-profile.php
   ├── config/
   │   └── database.php
   └── database/
       ├── schema.sql
       ├── migration_auth.sql
       └── clean.sql
   ```

2. **Configurer la clé API Gemini** :
   - Ouvrez `/Applications/XAMPP/htdocs/chatrlatan/api/gemini.php`
   - Ligne 14, remplacez `VOTRE_CLE_API_GEMINI_ICI` par votre vraie clé API
   
   ```php
   $this->apiKey = 'VOTRE_VRAIE_CLE_API_ICI';
   ```

3. **Tester le backend** :
   - Ouvrez : http://localhost/chatrlatan/api/bot-profile.php
   - Vous devriez voir le profil du bot en JSON

### ÉTAPE 3 : Installer le Frontend React

1. **Aller dans le dossier frontend** :
   ```bash
   cd frontend
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Configurer l'URL de l'API** (si nécessaire) :
   - Ouvrez `frontend/src/services/api.js`
   - Vérifiez que l'URL de base est correcte :
   
   ```javascript
   const API_BASE_URL = 'http://localhost/chatrlatan/api';
   ```

4. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

5. **Ouvrir l'application** :
   - Frontend : http://localhost:3000
   - Le site devrait s'ouvrir automatiquement

---

## 🧪 TESTER L'APPLICATION

### Test Backend
```bash
# Test du profil du bot
curl http://localhost/chatrlatan/api/bot-profile.php

# Test d'envoi de message (avec fallback si Gemini non configuré)
curl -X POST http://localhost/chatrlatan/api/message.php \
  -H "Content-Type: application/json" \
  -d '{"message":"Bonjour!"}'

# Test de l'historique
curl http://localhost/chatrlatan/api/history.php
```

### Test Frontend
1. Ouvrez http://localhost:3000
2. Cliquez sur "Commencer à philosopher"
3. Posez une question (ex: "Il va pleuvoir demain ?")
4. Admirez la réponse absurde du Professeur Absurde

---

## 🔧 RÉSOLUTION DE PROBLÈMES

### ❌ Erreur "Access denied for user 'root'"
- Vérifiez que MySQL est bien démarré dans XAMPP
- Modifiez `backend/config/database.php` avec vos identifiants MySQL

### ❌ Erreur CORS
- Vérifiez que `backend/config/database.php` contient bien les headers CORS
- Vérifiez que `.htaccess` est présent dans `backend/`

### ❌ Le bot répond avec des messages génériques (fallback)
- La clé API Gemini n'est pas configurée ou invalide
- Modifiez `backend/api/gemini.php` ligne 14
- Vérifiez votre quota API sur Google AI Studio

### ❌ Erreur 404 sur les appels API
- Vérifiez que Apache est bien démarré dans XAMPP
- Vérifiez l'URL : `http://localhost/chatrlatan/api/` (pas `localhost:8080`)
- Le dossier `backend` doit être dans `htdocs/chatrlatan/`

### ❌ La page reste blanche
- Ouvrez la console du navigateur (F12)
- Vérifiez que `npm run dev` tourne sans erreurs
- Vérifiez que l'API backend répond bien

---

## 📁 STRUCTURE DU PROJET

```
ProjetChatbot/
├── frontend/                    # Application React
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth.jsx         # Login/Register
│   │   │   ├── Chat.jsx         # Interface de chat
│   │   │   ├── Message.jsx      # Composant message
│   │   │   ├── BotProfile.jsx   # Profil du bot
│   │   │   └── Home.jsx         # Page d'accueil
│   │   ├── services/
│   │   │   └── api.js           # Service API (+ auth)
│   │   ├── App.jsx              # Composant principal
│   │   └── main.jsx             # Point d'entrée
│   └── package.json
│
└── backend/                     # API PHP (dans htdocs/chatrlatan)
    ├── config/
    │   └── database.php         # Connexion BDD + CORS
    ├── api/
    │   ├── auth.php             # Authentification (NEW!)
    │   ├── gemini.php           # Service Gemini
    │   ├── message.php          # POST /api/message (modifié)
    │   ├── history.php          # GET /api/history (modifié)
    │   └── bot-profile.php      # GET /api/bot-profile
    └── database/
        ├── schema.sql           # Schéma complet
        └── migration_auth.sql   # Migration pour BDD existante
```

---

## 🎨 AMÉLIORATIONS POSSIBLES

### 🔹 Authentification avancée (✅ IMPLÉMENTÉ)
- ✅ Système de login/register
- ✅ Sessions utilisateurs avec PHP
- ✅ Historique personnel par utilisateur
- ✅ Mode anonyme optionnel
- [ ] Récupération de mot de passe par email
- [ ] Authentification à deux facteurs (2FA)
- [ ] OAuth (Google, Facebook)

### 🔹 Système de sessions utilisateurs (✅ IMPLÉMENTÉ)
- ✅ Sessions PHP sécurisées
- ✅ Cookies avec credentials
- ✅ Persistance des sessions
- [ ] Gestion multi-appareils
- [ ] Sessions JWT

### 🔹 Personnalisation du bot
- Interface admin pour modifier le nom, avatar, style
- Plusieurs bots avec des personnalités différentes
- Sélecteur de personnalité (poète, scientifique fou, etc.)

### 🔹 Animations et effets
- Animations de typing plus élaborées
- Particules flottantes en arrière-plan
- Sons lors de l'envoi/réception de messages
- Mode sombre

### 🔹 Fonctionnalités avancées
- Export de conversation en PDF
- Partage de conversations via lien
- Réactions sur les messages (👍, 😂, 🤯)
- Suggestions de questions absurdes
- Statistiques (nombre de questions, mots les plus utilisés)

### 🔹 Optimisations
- Mise en cache des réponses fréquentes
- Pagination infinie pour l'historique
- Web Workers pour les appels API
- Service Worker pour mode offline

### 🔹 Multi-langues
- Détection automatique de la langue
- Professeur Absurde multilingue

---

## 🌟 EXEMPLE D'UTILISATION DE L'API GEMINI

Le fichier `backend/api/gemini.php` contient un exemple complet d'appel à l'API Gemini avec cURL.

**Points clés :**
- Utilisation de `curl_init()` et `curl_setopt_array()`
- Construction d'un prompt système forçant le style "philosophe du dimanche"
- Paramètres de génération (`temperature`, `maxOutputTokens`)
- Gestion des erreurs et réponses de secours (fallback)
- Extraction du texte généré depuis la réponse JSON

---

## 📝 LICENCE

MIT License - Faites ce que vous voulez avec ce code !

---

## 👨‍💻 AUTEUR

Créé avec ❤️ et beaucoup d'absurdité.

**Bon voyage dans les méandres philosophiques du Professeur Absurde !** 🎭✨
