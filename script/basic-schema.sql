-- Schéma de base simplifié pour démarrer rapidement
-- Sans dépendances sur Supabase Auth pour l'instant

-- Activer les extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Types ENUM
CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student');
CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'dropped', 'suspended');

-- Table des utilisateurs (temporaire, sans auth.users)
CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    role user_role NOT NULL DEFAULT 'student',
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    birth_date DATE,
    domain TEXT,
    avatar_url TEXT,
    bio TEXT,
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des catégories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    color TEXT DEFAULT '#10b981',
    icon TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Table des cours
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    short_description TEXT,
    category_id UUID REFERENCES categories(id),
    instructor_id UUID REFERENCES profiles(id),
    thumbnail_url TEXT,
    duration_hours INTEGER DEFAULT 0,
    level course_level DEFAULT 'beginner',
    price DECIMAL(10,2) DEFAULT 0,
    is_free BOOLEAN DEFAULT true,
    is_published BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    max_students INTEGER,
    prerequisites TEXT[],
    learning_objectives TEXT[],
    tags TEXT[],
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Table des inscriptions
CREATE TABLE course_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    progress INTEGER DEFAULT 0,
    completed_at TIMESTAMP NULL,
    last_accessed TIMESTAMP DEFAULT NOW(),
    total_time_spent INTEGER DEFAULT 0,
    status enrollment_status DEFAULT 'active',
    UNIQUE(course_id, student_id)
);

-- Table des modules de cours
CREATE TABLE course_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT,
    video_url TEXT,
    duration_minutes INTEGER DEFAULT 0,
    order_index INTEGER NOT NULL,
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Index pour les performances
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_email ON profiles(email);
CREATE INDEX idx_courses_published ON courses(is_published) WHERE is_published = true;
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_courses_category ON courses(category_id);
CREATE INDEX idx_enrollments_student ON course_enrollments(student_id);
CREATE INDEX idx_enrollments_course ON course_enrollments(course_id);

-- Données de test
INSERT INTO categories (name, description, color, icon) VALUES
('Construction', 'Cours de construction et gros œuvre', '#10b981', 'building-2'),
('Sécurité', 'Normes et procédures de sécurité', '#f59e0b', 'shield'),
('Management', 'Gestion de projets BTP', '#3b82f6', 'briefcase'),
('Installation', 'Second œuvre et installations', '#8b5cf6', 'wrench');

-- Utilisateurs de test
INSERT INTO profiles (first_name, last_name, email, role) VALUES
('Admin', 'ES BTP', 'admin@esbtp.local', 'admin'),
('Marie', 'Dubois', 'marie.dubois@esbtp.local', 'teacher'),
('Pierre', 'Martin', 'pierre.martin@esbtp.local', 'student'),
('Sophie', 'Bernard', 'sophie.bernard@esbtp.local', 'student');

-- Cours de test
INSERT INTO courses (title, description, category_id, instructor_id, is_published, level) 
SELECT 
    'Gros Œuvre Fondamental',
    'Apprenez les bases essentielles du gros œuvre dans la construction BTP',
    c.id,
    p.id,
    true,
    'beginner'
FROM categories c, profiles p
WHERE c.name = 'Construction' AND p.email = 'marie.dubois@esbtp.local';

INSERT INTO courses (title, description, category_id, instructor_id, is_published, level)
SELECT 
    'Sécurité sur Chantier',
    'Maîtrisez les protocoles de sécurité et la gestion des risques',
    c.id,
    p.id,
    true,
    'intermediate'
FROM categories c, profiles p
WHERE c.name = 'Sécurité' AND p.email = 'marie.dubois@esbtp.local';

-- Message de confirmation
SELECT 'Schéma de base ES BTP créé avec succès!' as message;