# 🔧 Guide de Résolution - Erreur Foreign Key

## ❌ Erreur rencontrée

```
#1005 - Can't create table `chatrlatan_db`.`messages` (errno: 150 "Foreign key constraint is incorrectly formed")
```

---

## ✅ Solution rapide

L'erreur vient de **l'ordre de création des tables**. La table `messages` essaie de créer une clé étrangère vers `users`, mais `users` n'existe pas encore !

### Option 1 : Utiliser le nouveau schema.sql (RECOMMANDÉ)

Le fichier `schema.sql` a été corrigé avec le bon ordre :

1. **Ouvrez phpMyAdmin** : http://localhost/phpmyadmin
2. **Supprimez les tables existantes** (si elles existent) :
   ```sql
   -- Dans l'onglet SQL de chatrlatan_db
   SET FOREIGN_KEY_CHECKS = 0;
   DROP TABLE IF EXISTS messages;
   DROP TABLE IF EXISTS users;
   DROP TABLE IF EXISTS bot_profile;
   SET FOREIGN_KEY_CHECKS = 1;
   ```

3. **Exécutez le nouveau schema.sql** :
   - Copiez tout le contenu de `backend/database/schema.sql`
   - Collez dans l'onglet SQL
   - Cliquez "Exécuter"

### Option 2 : Utiliser le script de nettoyage

```sql
-- Exécutez d'abord clean.sql
-- Puis exécutez schema.sql
```

---

## 📋 Ordre correct de création

**✅ BON ORDRE :**
```
1. users          (table parent)
2. bot_profile    (indépendante)
3. messages       (référence users via FK)
```

**❌ MAUVAIS ORDRE :**
```
1. messages       (référence users qui n'existe pas encore !)
2. users
3. bot_profile
```

---

## 🔍 Vérification après correction

### 1. Vérifier que les tables existent

```sql
SHOW TABLES FROM chatrlatan_db;
```

**Résultat attendu :**
```
+---------------------------+
| Tables_in_chatrlatan_db   |
+---------------------------+
| bot_profile               |
| messages                  |
| users                     |
+---------------------------+
```

### 2. Vérifier la structure de messages

```sql
DESCRIBE messages;
```

**Résultat attendu :**
```
+------------+-------------------+------+-----+-------------------+
| Field      | Type              | Null | Key | Default           |
+------------+-------------------+------+-----+-------------------+
| id         | int(11)           | NO   | PRI | NULL              |
| user_id    | int(11)           | YES  | MUL | NULL              |
| role       | enum('user','bot')| NO   |     | NULL              |
| content    | text              | NO   |     | NULL              |
| created_at | timestamp         | NO   |     | CURRENT_TIMESTAMP |
+------------+-------------------+------+-----+-------------------+
```

### 3. Vérifier la clé étrangère

```sql
SELECT 
    TABLE_NAME,
    COLUMN_NAME,
    CONSTRAINT_NAME,
    REFERENCED_TABLE_NAME,
    REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'chatrlatan_db' 
AND TABLE_NAME = 'messages'
AND REFERENCED_TABLE_NAME IS NOT NULL;
```

**Résultat attendu :**
```
+------------+-------------+------------------+-----------------------+------------------------+
| TABLE_NAME | COLUMN_NAME | CONSTRAINT_NAME  | REFERENCED_TABLE_NAME | REFERENCED_COLUMN_NAME |
+------------+-------------+------------------+-----------------------+------------------------+
| messages   | user_id     | messages_ibfk_1  | users                 | id                     |
+------------+-------------+------------------+-----------------------+------------------------+
```

---

## 🛠️ Procédure complète de réinitialisation

Si vous voulez recommencer à zéro :

### Étape 1 : Nettoyer la base

```sql
-- Dans phpMyAdmin, sélectionnez chatrlatan_db puis onglet SQL

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS bot_profile;
SET FOREIGN_KEY_CHECKS = 1;
```

### Étape 2 : Recréer avec le bon ordre

**Copiez et exécutez ce script :**

```sql
USE chatrlatan_db;

-- 1. Table users (EN PREMIER)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Table bot_profile (indépendante)
CREATE TABLE bot_profile (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(255),
    description TEXT,
    style_de_langage TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Table messages (EN DERNIER, après users)
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    role ENUM('user', 'bot') NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at),
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Données de test
INSERT INTO bot_profile (name, avatar_url, description, style_de_langage) VALUES (
    'Professeur Absurde',
    '/avatar-bot.png',
    'Philosophe du dimanche autoproclamé, maître incontesté de la digression cosmique.',
    'Absurde, poétique, hors-sujet.'
);
```

---

## 💡 Pourquoi cette erreur ?

### Explication technique

Une **clé étrangère** (Foreign Key) crée un lien entre deux tables :
- Table enfant : `messages.user_id`
- Table parent : `users.id`

**MySQL vérifie que :**
1. ✅ La table parent (`users`) existe
2. ✅ La colonne référencée (`users.id`) existe
3. ✅ Les types de colonnes correspondent (`INT` = `INT`)
4. ✅ La colonne référencée est indexée (PRIMARY KEY ou INDEX)

**Si `users` n'existe pas encore**, MySQL ne peut pas créer la FK → **Erreur 1005**.

---

## 🔧 Fichiers corrigés

Les fichiers suivants ont été mis à jour avec le bon ordre :

1. ✅ `backend/database/schema.sql` - Ordre corrigé
2. ✅ `backend/database/migration_auth.sql` - Gestion d'erreurs améliorée
3. ✅ `backend/database/clean.sql` - **NOUVEAU** - Script de nettoyage

---

## 📝 Checklist de vérification

Après avoir exécuté le script :

- [ ] Les 3 tables existent (`SHOW TABLES`)
- [ ] `users` a des index sur `email` et `username`
- [ ] `messages.user_id` est de type `INT NULL`
- [ ] La FK `messages_ibfk_1` existe
- [ ] Insertion de test fonctionne :
  ```sql
  INSERT INTO users (username, email, password_hash) 
  VALUES ('test', 'test@test.com', 'hash');
  
  INSERT INTO messages (user_id, role, content) 
  VALUES (1, 'user', 'Test message');
  ```
- [ ] La suppression en cascade fonctionne :
  ```sql
  DELETE FROM users WHERE id = 1;
  -- Les messages de cet utilisateur sont aussi supprimés
  SELECT COUNT(*) FROM messages WHERE user_id = 1; -- Doit retourner 0
  ```

---

## 🆘 Besoin d'aide ?

Si l'erreur persiste :

1. **Vérifiez la version MySQL** :
   ```sql
   SELECT VERSION();
   ```
   Minimum requis : MySQL 5.7+ ou MariaDB 10.3+

2. **Vérifiez les moteurs de stockage** :
   ```sql
   SHOW ENGINES;
   ```
   InnoDB doit être disponible et supporté

3. **Vérifiez les logs MySQL** :
   - XAMPP : `/Applications/XAMPP/xamppfiles/logs/mysql_error.log` (macOS)
   - Windows : `C:\xampp\mysql\data\mysql_error.log`

---

✅ Problème résolu ! Vous pouvez maintenant utiliser la base de données avec l'authentification.
