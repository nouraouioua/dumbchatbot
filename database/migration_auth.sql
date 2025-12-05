-- Migration pour ajouter l'authentification à une base existante
-- À exécuter dans phpMyAdmin si vous avez déjà créé la base de données

USE chatrlatan_db;

-- 1. Créer la table users si elle n'existe pas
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

-- 2. Vérifier si la colonne user_id existe déjà dans messages
SET @col_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE table_schema = 'chatrlatan_db' 
    AND table_name = 'messages' 
    AND column_name = 'user_id');

-- 3. Ajouter la colonne user_id si elle n'existe pas
SET @sql = IF(@col_exists = 0, 
    'ALTER TABLE messages ADD COLUMN user_id INT NULL AFTER id', 
    'SELECT "Column user_id already exists" as info');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 4. Ajouter l'index sur user_id
SET @index_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.STATISTICS 
    WHERE table_schema = 'chatrlatan_db' 
    AND table_name = 'messages' 
    AND index_name = 'idx_user_id');

SET @sql = IF(@index_exists = 0, 
    'ALTER TABLE messages ADD INDEX idx_user_id (user_id)', 
    'SELECT "Index idx_user_id already exists" as info');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- 5. Ajouter la contrainte de clé étrangère
SET @fk_exists = (SELECT COUNT(*) FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS 
    WHERE constraint_schema = 'chatrlatan_db' 
    AND table_name = 'messages' 
    AND constraint_type = 'FOREIGN KEY' 
    AND constraint_name = 'messages_ibfk_1');

-- Supprimer l'ancienne contrainte si elle existe
SET @sql = IF(@fk_exists > 0, 
    'ALTER TABLE messages DROP FOREIGN KEY messages_ibfk_1', 
    'SELECT "No existing FK to drop" as info');
PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Ajouter la nouvelle contrainte
ALTER TABLE messages 
ADD CONSTRAINT messages_ibfk_1 
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- 5. Créer un utilisateur de test (optionnel)
-- Mot de passe : "password123"
INSERT IGNORE INTO users (username, email, password_hash) VALUES
('demo_user', 'demo@chatrlatan.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Afficher un message de confirmation
SELECT 'Migration terminée avec succès !' as status;
