-- Seed des utilisateurs par défaut dans la base de données PostgreSQL
-- Supprime les utilisateurs existants et recrée la table si nécessaire

-- Créer la table users si elle n'existe pas
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'teacher', 'student')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Vider la table
DELETE FROM users;

-- Insérer les utilisateurs par défaut
INSERT INTO users (email, password, name, role) VALUES
('admin@klassci.com', 'admin123', 'Administrateur KLASSCI', 'admin'),
('teacher@klassci.com', 'teacher123', 'Marie Dubois', 'teacher'),
('student@klassci.com', 'student123', 'Lucas Martin', 'student');

-- Vérifier l'insertion
SELECT * FROM users ORDER BY role, name;