# 🔐 Guide d'Authentification - Chat-rlatan

## 📋 Vue d'ensemble

Le système d'authentification permet aux utilisateurs de :
- ✅ Créer un compte (inscription)
- ✅ Se connecter avec leurs identifiants
- ✅ Sauvegarder leur historique de conversations
- ✅ Se déconnecter
- ✅ Utiliser l'application en mode anonyme (sans compte)

---

## 🗄️ Modifications de la base de données

### Nouvelle table : `users`

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL
);
```

### Modification de la table `messages`

Ajout d'une clé étrangère vers `users` :

```sql
ALTER TABLE messages 
ADD COLUMN user_id INT NULL,
ADD INDEX idx_user_id (user_id),
ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
```

---

## 🔌 Endpoints API

### 1. Inscription (Register)

**URL** : `POST /api/auth.php?action=register`

**Body** :
```json
{
  "username": "professeur_absurde",
  "email": "prof@absurde.com",
  "password": "motdepasse123"
}
```

**Réponse (succès)** :
```json
{
  "success": true,
  "message": "Inscription réussie",
  "user": {
    "id": 1,
    "username": "professeur_absurde",
    "email": "prof@absurde.com"
  }
}
```

**Validations** :
- Username : 3-50 caractères, lettres, chiffres, tirets et underscores uniquement
- Email : format valide
- Password : minimum 6 caractères
- Username et email doivent être uniques

---

### 2. Connexion (Login)

**URL** : `POST /api/auth.php?action=login`

**Body** :
```json
{
  "login": "prof@absurde.com",  // Email OU username
  "password": "motdepasse123"
}
```

**Réponse (succès)** :
```json
{
  "success": true,
  "message": "Connexion réussie",
  "user": {
    "id": 1,
    "username": "professeur_absurde",
    "email": "prof@absurde.com"
  }
}
```

---

### 3. Déconnexion (Logout)

**URL** : `POST /api/auth.php?action=logout`

**Body** : (vide)

**Réponse** :
```json
{
  "success": true,
  "message": "Déconnexion réussie"
}
```

---

### 4. Vérifier l'authentification

**URL** : `GET /api/auth.php?action=check`

**Réponse (connecté)** :
```json
{
  "authenticated": true,
  "user": {
    "id": 1,
    "username": "professeur_absurde",
    "email": "prof@absurde.com"
  }
}
```

**Réponse (non connecté)** :
```json
{
  "authenticated": false
}
```

---

## 🔒 Sécurité

### Hachage des mots de passe

Les mots de passe sont hachés avec `password_hash()` (BCRYPT) :

```php
$passwordHash = password_hash($password, PASSWORD_BCRYPT);
```

Vérification avec `password_verify()` :

```php
if (password_verify($password, $user['password_hash'])) {
    // Mot de passe correct
}
```

### Sessions PHP

- Les sessions sont utilisées pour maintenir l'état de connexion
- `credentials: 'include'` dans fetch pour envoyer les cookies de session
- La session stocke : `user_id`, `username`, `email`

### Protection CORS

Les headers CORS sont configurés dans `config/database.php` pour permettre les requêtes cross-origin tout en sécurisant l'API.

---

## 🎨 Composants Frontend

### 1. Composant Auth (`Auth.jsx`)

**Fonctionnalités** :
- Basculer entre login et inscription
- Validation côté client
- Gestion des erreurs
- Mode anonyme (continuer sans compte)

**Props** :
- `onAuthSuccess(user)` : callback appelé après connexion/inscription réussie

### 2. App.jsx (modifié)

**Nouvelles fonctionnalités** :
- Vérification de l'authentification au chargement
- Affichage du nom d'utilisateur dans la nav
- Bouton de déconnexion
- Gestion de l'état utilisateur global

---

## 🔄 Flux d'authentification

### Inscription
1. Utilisateur remplit le formulaire
2. Validation côté client (format, longueur)
3. Envoi à `POST /api/auth.php?action=register`
4. Backend valide et crée l'utilisateur
5. Mot de passe haché avec BCRYPT
6. Session créée automatiquement
7. Redirection vers `/chat`

### Connexion
1. Utilisateur entre email/username + password
2. Envoi à `POST /api/auth.php?action=login`
3. Backend cherche l'utilisateur
4. Vérification du mot de passe avec `password_verify()`
5. Session créée
6. Mise à jour de `last_login`
7. Redirection vers `/chat`

### Déconnexion
1. Clic sur "Déconnexion"
2. Envoi à `POST /api/auth.php?action=logout`
3. Session détruite côté serveur
4. État utilisateur réinitialisé côté client

---

## 🧪 Test de l'authentification

### 1. Test manuel

#### Inscription
```bash
curl -X POST http://localhost/chatrlatan/api/auth.php?action=register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Connexion
```bash
curl -X POST http://localhost/chatrlatan/api/auth.php?action=login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "login": "test@example.com",
    "password": "password123"
  }'
```

#### Vérifier l'authentification
```bash
curl -X GET http://localhost/chatrlatan/api/auth.php?action=check \
  -b cookies.txt
```

### 2. Test via l'interface

1. Ouvrez http://localhost:3000
2. Cliquez sur "Se connecter / S'inscrire"
3. Créez un compte
4. Envoyez des messages dans le chat
5. Rafraîchissez la page (vous devriez rester connecté)
6. Déconnectez-vous
7. Reconnectez-vous (votre historique est préservé)

---

## 📊 Historique par utilisateur

### Modification de `message.php`

Les messages sont maintenant associés à l'utilisateur connecté :

```php
$userId = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : null;

// Insertion avec user_id
INSERT INTO messages (user_id, role, content) 
VALUES (:user_id, 'user', :content)
```

### Modification de `history.php`

L'historique filtre par `user_id` :

```sql
-- Utilisateur connecté : ses messages uniquement
SELECT * FROM messages WHERE user_id = :user_id

-- Utilisateur anonyme : messages sans user_id
SELECT * FROM messages WHERE user_id IS NULL
```

---

## 🚀 Mode anonyme

Les utilisateurs peuvent continuer à utiliser l'application sans compte :
- Messages stockés avec `user_id = NULL`
- Pas de persistance entre les sessions
- Bouton "Continuer sans compte" sur la page Auth

---

## 🎯 Améliorations futures possibles

### 🔹 Sécurité avancée
- [ ] Limitation du nombre de tentatives de connexion
- [ ] Tokens JWT au lieu de sessions PHP
- [ ] Vérification d'email à l'inscription
- [ ] Récupération de mot de passe par email
- [ ] Authentification à deux facteurs (2FA)

### 🔹 Profil utilisateur
- [ ] Page de profil utilisateur
- [ ] Modification du mot de passe
- [ ] Modification de l'email
- [ ] Avatar personnalisé
- [ ] Suppression de compte

### 🔹 Fonctionnalités sociales
- [ ] Partage de conversations
- [ ] Conversations publiques/privées
- [ ] Classement des conversations les plus drôles
- [ ] Système de badges/achievements

### 🔹 Administration
- [ ] Panel admin
- [ ] Gestion des utilisateurs
- [ ] Statistiques d'utilisation
- [ ] Modération des conversations

---

## 🔧 Configuration requise

### Backend
- PHP 7.4+ avec extensions :
  - PDO MySQL
  - Session
  - JSON
  - password_hash/password_verify

### Frontend
- React Router DOM (déjà installé)
- Fetch API avec credentials: 'include'

### Base de données
- MySQL 5.7+ ou MariaDB 10.3+
- Tables `users` et `messages` mises à jour

---

## ⚠️ Troubleshooting

### Erreur "Session already started"
Assurez-vous que `session_start()` n'est appelé qu'une fois par fichier.

### Cookies non envoyés
Vérifiez que `credentials: 'include'` est présent dans tous les appels fetch.

### CORS errors
Vérifiez les headers dans `config/database.php` :
```php
header('Access-Control-Allow-Origin: http://localhost:3000');
header('Access-Control-Allow-Credentials: true');
```

### Mots de passe non vérifiés
Assurez-vous d'utiliser `password_verify()` et non une comparaison directe.

---

## ✅ Checklist de migration

- [ ] Exécuter les nouvelles migrations SQL
- [ ] Copier `backend/api/auth.php` dans htdocs
- [ ] Mettre à jour `message.php` et `history.php`
- [ ] Installer les dépendances frontend (si nouvelles)
- [ ] Tester l'inscription
- [ ] Tester la connexion
- [ ] Tester la déconnexion
- [ ] Tester le mode anonyme
- [ ] Vérifier la persistance des sessions

---

Bon développement ! 🎭✨
