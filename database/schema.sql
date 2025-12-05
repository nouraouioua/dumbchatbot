-- Base de données Chat-rlatan
-- À exécuter dans phpMyAdmin

CREATE DATABASE IF NOT EXISTS chatrlatan_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE chatrlatan_db;

-- Table des utilisateurs (DOIT être créée EN PREMIER pour la clé étrangère)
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

-- Table du profil du bot
CREATE TABLE IF NOT EXISTS bot_profile (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(255),
    description TEXT,
    style_de_langage TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion du profil par défaut du Chat-rlatan
INSERT INTO bot_profile (name, avatar_url, description, style_de_langage) VALUES (
    'Professeur Absurde',
    '/avatar-bot.png',
    'Philosophe du dimanche autoproclamé, maître incontesté de la digression cosmique. Je ne réponds jamais directement aux questions, car la vérité est comme un chat : elle se cache toujours là où on ne la cherche pas.',
    'Absurde, poétique, hors-sujet, avec une touche de sagesse complètement inventée. J''utilise des métaphores étranges, je cite des philosophes imaginaires, et je transforme chaque question banale en réflexion existentielle déplacée.'
);

-- Table des messages (créée APRÈS users pour permettre la clé étrangère)
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    role ENUM('user', 'bot') NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at),
    INDEX idx_user_id (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Quelques messages d'exemple (optionnel)
INSERT INTO messages (role, content) VALUES
('user', 'Bonjour, comment vas-tu ?'),
('bot', 'Ah, la salutation rituelle ! Sais-tu que les abeilles ne se disent jamais bonjour ? Elles dansent. Peut-être devrions-nous danser au lieu de parler, ami chercheur de sens.');
