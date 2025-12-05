-- Script de nettoyage de la base de données
-- Utilisez ce script si vous avez des erreurs et voulez recommencer
-- ⚠️ ATTENTION : Ce script supprime TOUTES les données !

USE chatrlatan_db;

-- Désactiver les contraintes de clés étrangères temporairement
SET FOREIGN_KEY_CHECKS = 0;

-- Supprimer les tables dans n'importe quel ordre
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS bot_profile;

-- Réactiver les contraintes
SET FOREIGN_KEY_CHECKS = 1;

-- Afficher un message
SELECT 'Toutes les tables ont été supprimées. Vous pouvez maintenant exécuter schema.sql' as status;
