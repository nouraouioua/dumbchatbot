# 🔄 Guide de Migration - Ajout de l'Authentification

Ce guide vous aide à ajouter l'authentification à votre base de données Chat-rlatan existante.

---

## 📋 Prérequis

- Base de données `chatrlatan_db` déjà créée
- Tables `messages` et `bot_profile` existantes
- Accès à phpMyAdmin

---

## 🚀 Étapes de migration

### Étape 1 : Sauvegarder la base de données actuelle

**Dans phpMyAdmin :**
1. Sélectionnez la base `chatrlatan_db`
2. Cliquez sur l'onglet "Exporter"
3. Cliquez sur "Exécuter"
4. Téléchargez le fichier `.sql` (backup de sécurité)

---

### Étape 2 : Exécuter la migration SQL

**Option A : Via phpMyAdmin**

1. Ouvrez phpMyAdmin : http://localhost/phpmyadmin
2. Sélectionnez la base `chatrlatan_db`
3. Cliquez sur l'onglet "SQL"
4. Copiez-collez le contenu de `backend/database/migration_auth.sql`
5. Cliquez sur "Exécuter"

**Option B : Commandes manuelles**

```sql
-- 1. Créer la table users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Ajouter user_id à messages
ALTER TABLE messages ADD COLUMN user_id INT NULL AFTER id;

-- 3. Ajouter l'index
ALTER TABLE messages ADD INDEX idx_user_id (user_id);

-- 4. Ajouter la clé étrangère
ALTER TABLE messages 
ADD CONSTRAINT messages_ibfk_1 
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
```

---

### Étape 3 : Copier le nouveau fichier backend

```bash
# Copier auth.php dans le dossier API
# macOS/Linux
cp backend/api/auth.php /Applications/XAMPP/htdocs/chatrlatan/api/

# Windows (manuel)
# Copiez backend/api/auth.php vers C:\xampp\htdocs\chatrlatan\api\
```

---

### Étape 4 : Remplacer les fichiers modifiés

Les fichiers suivants ont été modifiés pour supporter l'authentification :

**Backend :**
- `backend/api/message.php` - Ajout de user_id
- `backend/api/history.php` - Filtrage par utilisateur

**Frontend :**
- `frontend/src/services/api.js` - Ajout des fonctions auth
- `frontend/src/App.jsx` - Gestion de l'état utilisateur
- `frontend/src/components/Home.jsx` - Boutons login/register

**Nouveaux fichiers :**
- `frontend/src/components/Auth.jsx` - Page login/register
- `frontend/src/components/Auth.css` - Styles

```bash
# Copier les fichiers backend modifiés
cp backend/api/message.php /Applications/XAMPP/htdocs/chatrlatan/api/
cp backend/api/history.php /Applications/XAMPP/htdocs/chatrlatan/api/

# Les fichiers frontend seront mis à jour automatiquement
# si vous utilisez npm run dev
```

---

### Étape 5 : Mettre à jour le frontend

```bash
cd frontend

# Installer les dépendances (si nouvelles)
npm install

# Redémarrer le serveur de développement
npm run dev
```

---

### Étape 6 : Tester l'authentification

#### Test 1 : Inscription

1. Ouvrez http://localhost:3000
2. Cliquez sur "Se connecter / S'inscrire"
3. Remplissez le formulaire d'inscription :
   - Username : `test_user`
   - Email : `test@example.com`
   - Password : `password123`
4. Cliquez sur "S'inscrire"
5. Vous devriez être redirigé vers `/chat`

#### Test 2 : Vérifier en BDD

Dans phpMyAdmin :
```sql
SELECT * FROM users;
-- Vous devriez voir votre nouvel utilisateur
```

#### Test 3 : Envoyer un message

1. Dans le chat, envoyez : "Bonjour !"
2. Vérifiez en BDD :
```sql
SELECT id, user_id, role, content FROM messages ORDER BY id DESC LIMIT 5;
-- Les messages devraient avoir un user_id
```

#### Test 4 : Déconnexion et reconnexion

1. Cliquez sur "Déconnexion" (en haut à droite)
2. Cliquez sur "Se connecter / S'inscrire"
3. Reconnectez-vous avec les mêmes identifiants
4. Votre historique devrait être présent

#### Test 5 : Mode anonyme

1. Déconnectez-vous
2. Cliquez sur "Continuer sans compte"
3. Envoyez un message
4. Vérifiez en BDD :
```sql
SELECT id, user_id, role, content FROM messages WHERE user_id IS NULL;
-- Les messages anonymes ont user_id = NULL
```

---

## 🔍 Vérification de la migration

### Checklist de vérification

- [ ] Table `users` créée avec succès
- [ ] Colonne `user_id` ajoutée à `messages`
- [ ] Index et clé étrangère créés
- [ ] Fichier `auth.php` copié dans `htdocs/chatrlatan/api/`
- [ ] Fichiers `message.php` et `history.php` mis à jour
- [ ] Frontend redémarré sans erreurs
- [ ] Page `/auth` accessible
- [ ] Inscription fonctionne
- [ ] Connexion fonctionne
- [ ] Messages associés au bon utilisateur
- [ ] Déconnexion fonctionne
- [ ] Mode anonyme fonctionne

### Commandes de vérification SQL

```sql
-- Vérifier la structure de users
DESCRIBE users;

-- Vérifier la structure de messages
DESCRIBE messages;

-- Afficher les contraintes
SHOW CREATE TABLE messages;

-- Compter les utilisateurs
SELECT COUNT(*) as total_users FROM users;

-- Voir les derniers messages avec leur utilisateur
SELECT m.id, m.role, m.content, u.username, m.created_at
FROM messages m
LEFT JOIN users u ON m.user_id = u.id
ORDER BY m.id DESC
LIMIT 10;
```

---

## ❌ Rollback (annulation)

Si quelque chose ne va pas, vous pouvez revenir en arrière :

```sql
-- Supprimer la contrainte de clé étrangère
ALTER TABLE messages DROP FOREIGN KEY messages_ibfk_1;

-- Supprimer l'index
ALTER TABLE messages DROP INDEX idx_user_id;

-- Supprimer la colonne user_id
ALTER TABLE messages DROP COLUMN user_id;

-- Supprimer la table users
DROP TABLE users;
```

Puis restaurez votre backup :
1. phpMyAdmin > Importer
2. Sélectionnez le fichier `.sql` de backup
3. Exécuter

---

## 🐛 Problèmes courants

### Erreur : "Column 'user_id' already exists"

La colonne existe déjà, c'est normal. Ignorez cette erreur.

### Erreur : "Cannot add foreign key constraint" (errno: 150)

**Cause :** La table `users` n'existe pas encore ou la colonne `user_id` a un type incompatible.

**Solution :**
1. Vérifiez que la table `users` existe :
   ```sql
   SHOW TABLES LIKE 'users';
   ```

2. Si elle n'existe pas, créez-la d'abord :
   ```sql
   CREATE TABLE users (
       id INT AUTO_INCREMENT PRIMARY KEY,
       username VARCHAR(50) NOT NULL UNIQUE,
       email VARCHAR(100) NOT NULL UNIQUE,
       password_hash VARCHAR(255) NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
       last_login TIMESTAMP NULL
   ) ENGINE=InnoDB;
   ```

3. Puis ajoutez la clé étrangère :
   ```sql
   ALTER TABLE messages 
   ADD CONSTRAINT messages_ibfk_1 
   FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
   ```

**Voir le guide complet :** `FK_ERROR_FIX.md`

### Frontend ne se met pas à jour

```bash
# Forcer la réinstallation
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Sessions ne fonctionnent pas

Vérifiez que `credentials: 'include'` est présent dans tous les appels fetch dans `api.js`.

---

## 📝 Notes importantes

### Données existantes

- Les messages existants auront `user_id = NULL`
- Ils seront visibles uniquement en mode anonyme
- Pour les associer à un utilisateur :

```sql
-- Associer tous les anciens messages à un utilisateur spécifique
UPDATE messages SET user_id = 1 WHERE user_id IS NULL;
```

### Sécurité

- Les mots de passe sont hachés avec BCRYPT
- Ne stockez JAMAIS de mots de passe en clair
- Les sessions expirent selon la config PHP
- HTTPS recommandé en production

---

## ✅ Migration terminée !

Votre Chat-rlatan supporte maintenant l'authentification ! 🎉

**Prochaines étapes :**
- Testez toutes les fonctionnalités
- Créez quelques comptes de test
- Explorez le guide complet dans `AUTH_GUIDE.md`

---

Besoin d'aide ? Consultez `AUTH_GUIDE.md` pour plus de détails ! 🚀
