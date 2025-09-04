-- =====================================================
-- SCHÉMA COMPLET SUPABASE POUR ES BTP MOODLE
-- =====================================================
-- Ce script crée toutes les tables nécessaires pour la plateforme

-- Activer les extensions nécessaires
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================
-- ENUMS (Types personnalisés)
-- =====================================================

DO $$ 
BEGIN
    -- Rôles utilisateur
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
        CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student');
    END IF;

    -- Niveaux de cours
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'course_level') THEN
        CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');
    END IF;

    -- Statut d'inscription
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'enrollment_status') THEN
        CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'dropped', 'suspended');
    END IF;

    -- Types de devoirs
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'assignment_type') THEN
        CREATE TYPE assignment_type AS ENUM ('individual', 'group', 'presentation', 'project');
    END IF;

    -- Statut de soumission
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'submission_status') THEN
        CREATE TYPE submission_status AS ENUM ('draft', 'submitted', 'graded', 'returned', 'missing');
    END IF;

    -- Types de questions
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'question_type') THEN
        CREATE TYPE question_type AS ENUM ('multiple_choice', 'single_choice', 'true_false', 'open_text', 'number');
    END IF;

    -- Plateformes vidéo
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'video_platform') THEN
        CREATE TYPE video_platform AS ENUM ('zoom', 'teams', 'meet', 'webex', 'native');
    END IF;

    -- Statut de session
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'session_status') THEN
        CREATE TYPE session_status AS ENUM ('scheduled', 'live', 'ended', 'cancelled', 'postponed');
    END IF;

    -- Types de messages
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'message_type') THEN
        CREATE TYPE message_type AS ENUM ('text', 'file', 'image', 'video', 'link', 'system');
    END IF;

    -- Types de notifications
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_type') THEN
        CREATE TYPE notification_type AS ENUM (
            'course_enrollment', 'assignment_due', 'grade_received', 'forum_reply', 
            'message_received', 'session_reminder', 'announcement', 'system'
        );
    END IF;

    -- Priorité des notifications
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_priority') THEN
        CREATE TYPE notification_priority AS ENUM ('low', 'normal', 'high', 'urgent');
    END IF;
END $$;

-- =====================================================
-- TABLE: profiles (Extension de auth.users)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    role user_role NOT NULL DEFAULT 'student',
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    birth_date DATE,
    domain TEXT, -- Domaine d'expertise pour teachers
    avatar_url TEXT,
    bio TEXT,
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: user_settings (Préférences utilisateur)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.user_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    language TEXT DEFAULT 'fr',
    timezone TEXT DEFAULT 'Europe/Paris',
    email_notifications BOOLEAN DEFAULT true,
    push_notifications BOOLEAN DEFAULT true,
    theme TEXT DEFAULT 'light',
    preferences JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: categories (Catégories de cours)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    color TEXT DEFAULT '#10b981',
    icon TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: courses (Cours principales)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    short_description TEXT,
    category_id UUID REFERENCES categories(id),
    instructor_id UUID REFERENCES profiles(id),
    thumbnail_url TEXT,
    banner_url TEXT,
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
    meta_data JSONB DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: course_modules (Modules de cours)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.course_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    content TEXT, -- Contenu markdown/HTML
    video_url TEXT,
    duration_minutes INTEGER DEFAULT 0,
    order_index INTEGER NOT NULL,
    is_published BOOLEAN DEFAULT false,
    resources JSONB DEFAULT '[]', -- Fichiers attachés
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: course_enrollments (Inscriptions aux cours)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.course_enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    progress INTEGER DEFAULT 0, -- Pourcentage 0-100
    completed_at TIMESTAMP NULL,
    last_accessed TIMESTAMP DEFAULT NOW(),
    total_time_spent INTEGER DEFAULT 0, -- En minutes
    certificate_issued BOOLEAN DEFAULT false,
    certificate_url TEXT,
    status enrollment_status DEFAULT 'active',
    
    UNIQUE(course_id, student_id)
);

-- =====================================================
-- TABLE: course_progress (Progression détaillée)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.course_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enrollment_id UUID REFERENCES course_enrollments(id) ON DELETE CASCADE,
    module_id UUID REFERENCES course_modules(id) ON DELETE CASCADE,
    completed_at TIMESTAMP NULL,
    time_spent_minutes INTEGER DEFAULT 0,
    last_position INTEGER DEFAULT 0, -- Position dans le module (secondes pour vidéo)
    attempts INTEGER DEFAULT 0,
    
    UNIQUE(enrollment_id, module_id)
);

-- =====================================================
-- TABLE: assignments (Devoirs)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    module_id UUID REFERENCES course_modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    instructions TEXT,
    due_date TIMESTAMP,
    max_points INTEGER DEFAULT 100,
    assignment_type assignment_type DEFAULT 'individual',
    submission_types TEXT[] DEFAULT ARRAY['file', 'text'], -- file, text, url
    allowed_file_types TEXT[] DEFAULT ARRAY['.pdf', '.doc', '.docx'],
    max_file_size_mb INTEGER DEFAULT 10,
    allow_late_submissions BOOLEAN DEFAULT false,
    late_penalty_percent INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT false,
    rubric JSONB DEFAULT '{}', -- Critères d'évaluation
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: assignment_submissions (Soumissions de devoirs)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.assignment_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID REFERENCES assignments(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    submission_text TEXT,
    file_urls TEXT[],
    submitted_at TIMESTAMP DEFAULT NOW(),
    is_late BOOLEAN DEFAULT false,
    status submission_status DEFAULT 'submitted',
    grade INTEGER NULL, -- Note sur max_points
    grade_percentage DECIMAL(5,2) NULL, -- Pourcentage calculé
    feedback TEXT,
    graded_at TIMESTAMP NULL,
    graded_by UUID REFERENCES profiles(id),
    attempts INTEGER DEFAULT 1,
    
    UNIQUE(assignment_id, student_id)
);

-- =====================================================
-- TABLE: quizzes (Quiz et évaluations)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    module_id UUID REFERENCES course_modules(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    instructions TEXT,
    time_limit_minutes INTEGER, -- NULL = pas de limite
    attempts_allowed INTEGER DEFAULT 1,
    passing_score_percentage INTEGER DEFAULT 60,
    shuffle_questions BOOLEAN DEFAULT false,
    show_correct_answers BOOLEAN DEFAULT true,
    show_results_immediately BOOLEAN DEFAULT true,
    is_published BOOLEAN DEFAULT false,
    availability_start TIMESTAMP,
    availability_end TIMESTAMP,
    total_points INTEGER DEFAULT 0, -- Calculé automatiquement
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: video_sessions (Sessions de visioconférence)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.video_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    instructor_id UUID REFERENCES profiles(id),
    scheduled_at TIMESTAMP NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    timezone TEXT DEFAULT 'Europe/Paris',
    platform video_platform DEFAULT 'zoom',
    meeting_url TEXT,
    meeting_id TEXT,
    passcode TEXT,
    status session_status DEFAULT 'scheduled',
    max_participants INTEGER,
    is_recorded BOOLEAN DEFAULT false,
    recording_url TEXT,
    recording_duration_minutes INTEGER,
    agenda TEXT,
    prerequisites TEXT[],
    materials JSONB DEFAULT '[]', -- Liens vers ressources
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: conversations (Conversations privées)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT,
    conversation_type TEXT DEFAULT 'direct', -- 'direct' ou 'group'
    created_by UUID REFERENCES profiles(id),
    is_archived BOOLEAN DEFAULT false,
    last_message_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: messages (Messages privés)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES profiles(id),
    content TEXT NOT NULL,
    message_type message_type DEFAULT 'text',
    attachment_urls TEXT[] DEFAULT '{}',
    is_system_message BOOLEAN DEFAULT false,
    reply_to_message_id UUID REFERENCES messages(id),
    is_deleted BOOLEAN DEFAULT false,
    sent_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: notifications (Notifications utilisateur)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT,
    notification_type notification_type NOT NULL,
    priority notification_priority DEFAULT 'normal',
    is_read BOOLEAN DEFAULT false,
    action_url TEXT,
    action_text TEXT,
    related_id UUID, -- ID de l'entité liée (cours, devoir, etc.)
    expires_at TIMESTAMP,
    sent_via TEXT[] DEFAULT ARRAY['in_app'], -- in_app, email, push
    email_sent_at TIMESTAMP,
    push_sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- INDEX POUR LES PERFORMANCES
-- =====================================================

-- Index pour les requêtes fréquentes
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_active ON profiles(is_active) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

CREATE INDEX IF NOT EXISTS idx_courses_published ON courses(is_published) WHERE is_published = true;
CREATE INDEX IF NOT EXISTS idx_courses_instructor ON courses(instructor_id);
CREATE INDEX IF NOT EXISTS idx_courses_category ON courses(category_id);
CREATE INDEX IF NOT EXISTS idx_courses_featured ON courses(is_featured) WHERE is_featured = true;

CREATE INDEX IF NOT EXISTS idx_enrollments_student ON course_enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course ON course_enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_active ON course_enrollments(course_id, student_id) WHERE status = 'active';

CREATE INDEX IF NOT EXISTS idx_modules_course ON course_modules(course_id);
CREATE INDEX IF NOT EXISTS idx_modules_order ON course_modules(course_id, order_index);

CREATE INDEX IF NOT EXISTS idx_assignments_course ON assignments(course_id);
CREATE INDEX IF NOT EXISTS idx_assignments_due ON assignments(due_date) WHERE due_date > NOW();

CREATE INDEX IF NOT EXISTS idx_submissions_assignment ON assignment_submissions(assignment_id);
CREATE INDEX IF NOT EXISTS idx_submissions_student ON assignment_submissions(student_id);

CREATE INDEX IF NOT EXISTS idx_sessions_instructor ON video_sessions(instructor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_course ON video_sessions(course_id);
CREATE INDEX IF NOT EXISTS idx_sessions_scheduled ON video_sessions(scheduled_at) WHERE status = 'scheduled';

CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_timestamp ON messages(sent_at DESC);
CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);

CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id) WHERE is_read = false;
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(notification_type);

-- =====================================================
-- FONCTIONS UTILITAIRES
-- =====================================================

-- Fonction pour calculer la progression d'un cours
CREATE OR REPLACE FUNCTION calculate_course_progress(enrollment_id_param uuid)
RETURNS integer
LANGUAGE plpgsql
AS $$
DECLARE
  total_modules integer;
  completed_modules integer;
  progress_percentage integer;
BEGIN
  -- Compter le nombre total de modules
  SELECT COUNT(*)
  INTO total_modules
  FROM course_modules cm
  JOIN course_enrollments ce ON cm.course_id = ce.course_id
  WHERE ce.id = enrollment_id_param AND cm.is_published = true;
  
  -- Compter les modules complétés
  SELECT COUNT(*)
  INTO completed_modules
  FROM course_progress cp
  WHERE cp.enrollment_id = enrollment_id_param AND cp.completed_at IS NOT NULL;
  
  -- Calculer le pourcentage
  IF total_modules > 0 THEN
    progress_percentage := (completed_modules * 100) / total_modules;
  ELSE
    progress_percentage := 0;
  END IF;
  
  -- Mettre à jour l'inscription
  UPDATE course_enrollments 
  SET progress = progress_percentage, updated_at = NOW()
  WHERE id = enrollment_id_param;
  
  RETURN progress_percentage;
END;
$$;

-- Fonction pour créer des notifications automatiques
CREATE OR REPLACE FUNCTION create_notification(
  p_user_id uuid,
  p_title text,
  p_content text,
  p_type notification_type,
  p_related_id uuid DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
AS $$
DECLARE
  notification_id uuid;
BEGIN
  INSERT INTO notifications (user_id, title, content, notification_type, related_id)
  VALUES (p_user_id, p_title, p_content, p_type, p_related_id)
  RETURNING id INTO notification_id;
  
  RETURN notification_id;
END;
$$;

-- =====================================================
-- TRIGGERS
-- =====================================================

-- Trigger pour mettre à jour automatiquement la progression
CREATE OR REPLACE FUNCTION update_course_progress_trigger()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  PERFORM calculate_course_progress(NEW.enrollment_id);
  RETURN NEW;
END;
$$;

-- Créer le trigger s'il n'existe pas
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'course_progress_update_trigger') THEN
        CREATE TRIGGER course_progress_update_trigger
            AFTER INSERT OR UPDATE ON course_progress
            FOR EACH ROW
            EXECUTE FUNCTION update_course_progress_trigger();
    END IF;
END $$;

-- Trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Appliquer le trigger sur les tables nécessaires
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_profiles_updated_at') THEN
        CREATE TRIGGER update_profiles_updated_at
            BEFORE UPDATE ON profiles
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_courses_updated_at') THEN
        CREATE TRIGGER update_courses_updated_at
            BEFORE UPDATE ON courses
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at_column();
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_assignments_updated_at') THEN
        CREATE TRIGGER update_assignments_updated_at
            BEFORE UPDATE ON assignments
            FOR EACH ROW
            EXECUTE FUNCTION update_updated_at_column();
    END IF;
END $$;

-- =====================================================
-- DONNÉES DE TEST (OPTIONNEL)
-- =====================================================

-- Insérer des catégories de base
INSERT INTO categories (name, description, color, icon) VALUES
('Construction', 'Cours de construction et gros œuvre', '#10b981', 'building-2'),
('Sécurité', 'Normes et procédures de sécurité', '#f59e0b', 'shield'),
('Management', 'Gestion de projets BTP', '#3b82f6', 'briefcase'),
('Installation', 'Second œuvre et installations', '#8b5cf6', 'wrench')
ON CONFLICT DO NOTHING;

-- Message de confirmation
DO $$ 
BEGIN
  RAISE NOTICE 'Schéma ES BTP Moodle créé avec succès !';
  RAISE NOTICE 'Tables créées : profiles, courses, enrollments, assignments, sessions, messages, notifications';
  RAISE NOTICE 'Index et triggers configurés pour les performances';
END $$;