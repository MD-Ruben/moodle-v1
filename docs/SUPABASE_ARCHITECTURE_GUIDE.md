# Guide d'Architecture Supabase pour ES BTP Moodle

## 🎯 Vue d'ensemble

Ce document détaille l'architecture complète Supabase pour transformer le prototype ES BTP Moodle en application production-ready.

---

## 📊 Schéma de Base de Données

### 🔐 Tables d'Authentification et Profils

```sql
-- =====================================================
-- TABLE: profiles (Extension de auth.users)
-- =====================================================
CREATE TABLE public.profiles (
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

-- Type ENUM pour les rôles
CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student');

-- =====================================================
-- TABLE: user_settings (Préférences utilisateur)
-- =====================================================
CREATE TABLE public.user_settings (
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
```

### 📚 Tables du Système de Cours

```sql
-- =====================================================
-- TABLE: categories (Catégories de cours)
-- =====================================================
CREATE TABLE public.categories (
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
CREATE TABLE public.courses (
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

-- Type ENUM pour niveaux de cours
CREATE TYPE course_level AS ENUM ('beginner', 'intermediate', 'advanced');

-- =====================================================
-- TABLE: course_modules (Modules de cours)
-- =====================================================
CREATE TABLE public.course_modules (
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
CREATE TABLE public.course_enrollments (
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

-- Type ENUM pour statut inscription
CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'dropped', 'suspended');

-- =====================================================
-- TABLE: course_progress (Progression détaillée)
-- =====================================================
CREATE TABLE public.course_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    enrollment_id UUID REFERENCES course_enrollments(id) ON DELETE CASCADE,
    module_id UUID REFERENCES course_modules(id) ON DELETE CASCADE,
    completed_at TIMESTAMP NULL,
    time_spent_minutes INTEGER DEFAULT 0,
    last_position INTEGER DEFAULT 0, -- Position dans le module (secondes pour vidéo)
    attempts INTEGER DEFAULT 0,
    
    UNIQUE(enrollment_id, module_id)
);
```

### 📝 Tables des Activités Pédagogiques

```sql
-- =====================================================
-- TABLE: assignments (Devoirs)
-- =====================================================
CREATE TABLE public.assignments (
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

-- Type ENUM pour types de devoirs
CREATE TYPE assignment_type AS ENUM ('individual', 'group', 'presentation', 'project');

-- =====================================================
-- TABLE: assignment_submissions (Soumissions de devoirs)
-- =====================================================
CREATE TABLE public.assignment_submissions (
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

-- Type ENUM pour statut soumission
CREATE TYPE submission_status AS ENUM ('draft', 'submitted', 'graded', 'returned', 'missing');

-- =====================================================
-- TABLE: quizzes (Quiz et évaluations)
-- =====================================================
CREATE TABLE public.quizzes (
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
-- TABLE: quiz_questions (Questions de quiz)
-- =====================================================
CREATE TABLE public.quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type question_type NOT NULL,
    points INTEGER DEFAULT 1,
    order_index INTEGER NOT NULL,
    explanation TEXT, -- Explication de la bonne réponse
    media_url TEXT, -- Image ou vidéo attachée
    options JSONB DEFAULT '[]', -- Pour QCM: [{"text": "Option A", "correct": true}]
    correct_answer TEXT, -- Pour questions ouvertes
    created_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types de questions
CREATE TYPE question_type AS ENUM ('multiple_choice', 'single_choice', 'true_false', 'open_text', 'number');

-- =====================================================
-- TABLE: quiz_attempts (Tentatives de quiz)
-- =====================================================
CREATE TABLE public.quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    student_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    started_at TIMESTAMP DEFAULT NOW(),
    submitted_at TIMESTAMP NULL,
    time_spent_seconds INTEGER DEFAULT 0,
    score INTEGER DEFAULT 0,
    percentage DECIMAL(5,2) DEFAULT 0,
    is_completed BOOLEAN DEFAULT false,
    attempt_number INTEGER DEFAULT 1,
    answers JSONB DEFAULT '{}', -- {question_id: answer}
    
    UNIQUE(quiz_id, student_id, attempt_number)
);

-- =====================================================
-- TABLE: surveys (Enquêtes et sondages)
-- =====================================================
CREATE TABLE public.surveys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    survey_type survey_type DEFAULT 'feedback',
    is_anonymous BOOLEAN DEFAULT true,
    is_published BOOLEAN DEFAULT false,
    availability_start TIMESTAMP,
    availability_end TIMESTAMP,
    questions JSONB DEFAULT '[]', -- Structure flexible pour questions
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types d'enquêtes
CREATE TYPE survey_type AS ENUM ('feedback', 'satisfaction', 'evaluation', 'poll');

-- =====================================================
-- TABLE: survey_responses (Réponses aux enquêtes)
-- =====================================================
CREATE TABLE public.survey_responses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    survey_id UUID REFERENCES surveys(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE, -- NULL si anonyme
    responses JSONB NOT NULL, -- {question_id: answer}
    submitted_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(survey_id, user_id) -- Un utilisateur = une réponse
);
```

### 🎥 Tables de Visioconférence

```sql
-- =====================================================
-- TABLE: video_sessions (Sessions de visioconférence)
-- =====================================================
CREATE TABLE public.video_sessions (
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

-- Type ENUM pour plateformes vidéo
CREATE TYPE video_platform AS ENUM ('zoom', 'teams', 'meet', 'webex', 'native');

-- Type ENUM pour statut session
CREATE TYPE session_status AS ENUM ('scheduled', 'live', 'ended', 'cancelled', 'postponed');

-- =====================================================
-- TABLE: session_registrations (Inscriptions aux sessions)
-- =====================================================
CREATE TABLE public.session_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES video_sessions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    registered_at TIMESTAMP DEFAULT NOW(),
    attendance_status attendance_status DEFAULT 'registered',
    joined_at TIMESTAMP NULL,
    left_at TIMESTAMP NULL,
    duration_minutes INTEGER DEFAULT 0,
    
    UNIQUE(session_id, user_id)
);

-- Type ENUM pour statut de participation
CREATE TYPE attendance_status AS ENUM ('registered', 'attended', 'absent', 'late', 'partial');

-- =====================================================
-- TABLE: session_chat (Messages pendant les sessions)
-- =====================================================
CREATE TABLE public.session_chat (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES video_sessions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id),
    message TEXT NOT NULL,
    message_type chat_message_type DEFAULT 'text',
    timestamp_seconds INTEGER, -- Position dans l'enregistrement
    sent_at TIMESTAMP DEFAULT NOW(),
    is_private BOOLEAN DEFAULT false,
    recipient_id UUID REFERENCES profiles(id) -- Pour messages privés
);

-- Type ENUM pour types de messages chat
CREATE TYPE chat_message_type AS ENUM ('text', 'file', 'emoji', 'system');
```

### 💬 Tables de Communication

```sql
-- =====================================================
-- TABLE: forums (Forums de discussion)
-- =====================================================
CREATE TABLE public.forums (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE, -- NULL pour forum général
    title TEXT NOT NULL,
    description TEXT,
    forum_type forum_type DEFAULT 'course',
    is_active BOOLEAN DEFAULT true,
    is_moderated BOOLEAN DEFAULT false,
    moderators UUID[] DEFAULT '{}', -- Array des IDs des modérateurs
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types de forums
CREATE TYPE forum_type AS ENUM ('general', 'course', 'announcement', 'qa');

-- =====================================================
-- TABLE: forum_topics (Sujets de discussion)
-- =====================================================
CREATE TABLE public.forum_topics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    forum_id UUID REFERENCES forums(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    author_id UUID REFERENCES profiles(id),
    is_pinned BOOLEAN DEFAULT false,
    is_locked BOOLEAN DEFAULT false,
    is_announcement BOOLEAN DEFAULT false,
    views_count INTEGER DEFAULT 0,
    replies_count INTEGER DEFAULT 0,
    last_reply_at TIMESTAMP,
    last_reply_by UUID REFERENCES profiles(id),
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: forum_replies (Réponses aux sujets)
-- =====================================================
CREATE TABLE public.forum_replies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    topic_id UUID REFERENCES forum_topics(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    author_id UUID REFERENCES profiles(id),
    parent_reply_id UUID REFERENCES forum_replies(id), -- Pour réponses imbriquées
    is_solution BOOLEAN DEFAULT false, -- Marquer comme solution
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- =====================================================
-- TABLE: forum_likes (Likes sur posts et réponses)
-- =====================================================
CREATE TABLE public.forum_likes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    reply_id UUID REFERENCES forum_replies(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(user_id, reply_id)
);

-- =====================================================
-- TABLE: conversations (Conversations privées)
-- =====================================================
CREATE TABLE public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT,
    conversation_type conversation_type DEFAULT 'direct',
    created_by UUID REFERENCES profiles(id),
    is_archived BOOLEAN DEFAULT false,
    last_message_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types de conversations
CREATE TYPE conversation_type AS ENUM ('direct', 'group');

-- =====================================================
-- TABLE: conversation_participants (Participants aux conversations)
-- =====================================================
CREATE TABLE public.conversation_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    joined_at TIMESTAMP DEFAULT NOW(),
    last_read_at TIMESTAMP DEFAULT NOW(),
    is_admin BOOLEAN DEFAULT false, -- Pour conversations de groupe
    
    UNIQUE(conversation_id, user_id)
);

-- =====================================================
-- TABLE: messages (Messages privés)
-- =====================================================
CREATE TABLE public.messages (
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

-- Type ENUM pour types de messages
CREATE TYPE message_type AS ENUM ('text', 'file', 'image', 'video', 'link', 'system');

-- =====================================================
-- TABLE: message_read_status (Statut de lecture des messages)
-- =====================================================
CREATE TABLE public.message_read_status (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    message_id UUID REFERENCES messages(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    read_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(message_id, user_id)
);
```

### 📅 Tables de Calendrier et Événements

```sql
-- =====================================================
-- TABLE: calendar_events (Événements du calendrier)
-- =====================================================
CREATE TABLE public.calendar_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    event_type event_type NOT NULL,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP,
    all_day BOOLEAN DEFAULT false,
    location TEXT,
    virtual_link TEXT,
    course_id UUID REFERENCES courses(id),
    assignment_id UUID REFERENCES assignments(id),
    session_id UUID REFERENCES video_sessions(id),
    created_by UUID REFERENCES profiles(id),
    visibility event_visibility DEFAULT 'public',
    is_recurring BOOLEAN DEFAULT false,
    recurrence_pattern JSONB, -- Configuration récurrence
    reminder_minutes INTEGER[] DEFAULT ARRAY[15], -- Rappels en minutes
    color TEXT DEFAULT '#10b981',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types d'événements
CREATE TYPE event_type AS ENUM ('course', 'assignment', 'exam', 'meeting', 'holiday', 'deadline', 'other');

-- Type ENUM pour visibilité événements
CREATE TYPE event_visibility AS ENUM ('public', 'course', 'private');

-- =====================================================
-- TABLE: event_participants (Participants aux événements)
-- =====================================================
CREATE TABLE public.event_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES calendar_events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    participation_status participation_status DEFAULT 'pending',
    response_date TIMESTAMP,
    
    UNIQUE(event_id, user_id)
);

-- Type ENUM pour statut de participation
CREATE TYPE participation_status AS ENUM ('pending', 'accepted', 'declined', 'maybe');
```

### 🔔 Tables de Notifications

```sql
-- =====================================================
-- TABLE: notifications (Notifications utilisateur)
-- =====================================================
CREATE TABLE public.notifications (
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

-- Type ENUM pour types de notifications
CREATE TYPE notification_type AS ENUM (
    'course_enrollment', 'assignment_due', 'grade_received', 'forum_reply', 
    'message_received', 'session_reminder', 'announcement', 'system'
);

-- Type ENUM pour priorité notifications
CREATE TYPE notification_priority AS ENUM ('low', 'normal', 'high', 'urgent');

-- =====================================================
-- TABLE: notification_templates (Templates d'emails)
-- =====================================================
CREATE TABLE public.notification_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_type notification_type NOT NULL,
    subject_template TEXT NOT NULL,
    body_template TEXT NOT NULL,
    variables JSONB DEFAULT '[]', -- Variables disponibles
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### 📊 Tables d'Analytics et Tracking

```sql
-- =====================================================
-- TABLE: user_activity_logs (Logs d'activité utilisateur)
-- =====================================================
CREATE TABLE public.user_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    activity_type activity_type NOT NULL,
    resource_type resource_type,
    resource_id UUID,
    metadata JSONB DEFAULT '{}', -- Données contextuelles
    duration_seconds INTEGER,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Type ENUM pour types d'activités
CREATE TYPE activity_type AS ENUM (
    'login', 'logout', 'course_view', 'module_start', 'module_complete',
    'assignment_submit', 'quiz_start', 'quiz_complete', 'forum_post',
    'message_send', 'session_join', 'file_download', 'search'
);

-- Type ENUM pour types de ressources
CREATE TYPE resource_type AS ENUM (
    'course', 'module', 'assignment', 'quiz', 'forum', 'message', 'session', 'file'
);

-- =====================================================
-- TABLE: learning_analytics (Analytics d'apprentissage)
-- =====================================================
CREATE TABLE public.learning_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
    metric_type analytics_metric NOT NULL,
    metric_value DECIMAL(10,2) NOT NULL,
    metric_date DATE DEFAULT CURRENT_DATE,
    additional_data JSONB DEFAULT '{}',
    
    UNIQUE(user_id, course_id, metric_type, metric_date)
);

-- Type ENUM pour métriques analytics
CREATE TYPE analytics_metric AS ENUM (
    'time_spent_minutes', 'modules_completed', 'assignments_submitted',
    'quizzes_completed', 'forum_posts', 'session_attendance',
    'engagement_score', 'progress_percentage'
);

-- =====================================================
-- TABLE: system_analytics (Analytics système)
-- =====================================================
CREATE TABLE public.system_analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_type system_metric NOT NULL,
    metric_value DECIMAL(10,2) NOT NULL,
    metric_date DATE DEFAULT CURRENT_DATE,
    breakdown JSONB DEFAULT '{}', -- Détails par catégorie
    
    UNIQUE(metric_type, metric_date)
);

-- Type ENUM pour métriques système
CREATE TYPE system_metric AS ENUM (
    'active_users', 'new_registrations', 'course_completions',
    'total_sessions', 'average_session_duration', 'file_uploads_mb',
    'forum_activity', 'message_count'
);
```

---

## 🔐 Row Level Security (RLS) Policies

### Policies pour la table `profiles`

```sql
-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Users can view their own profile and public info of others
CREATE POLICY "Users can view profiles" ON profiles
  FOR SELECT USING (
    id = auth.uid() OR 
    (is_active = true AND id IN (
      -- Students can see their classmates
      SELECT DISTINCT p.id FROM profiles p
      JOIN course_enrollments ce ON p.id = ce.student_id
      WHERE ce.course_id IN (
        SELECT course_id FROM course_enrollments WHERE student_id = auth.uid()
      )
    ))
  );

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (id = auth.uid());

-- Admins can do everything
CREATE POLICY "Admins can manage profiles" ON profiles
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
```

### Policies pour la table `courses`

```sql
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Anyone can view published courses
CREATE POLICY "Anyone can view published courses" ON courses
  FOR SELECT USING (is_published = true);

-- Teachers can manage their own courses
CREATE POLICY "Teachers can manage own courses" ON courses
  FOR ALL USING (
    instructor_id = auth.uid() OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Students can view courses they're enrolled in
CREATE POLICY "Students can view enrolled courses" ON courses
  FOR SELECT USING (
    id IN (
      SELECT course_id FROM course_enrollments 
      WHERE student_id = auth.uid()
    )
  );
```

### Policies pour les activités et soumissions

```sql
-- Assignments
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "View assignments in enrolled courses" ON assignments
  FOR SELECT USING (
    course_id IN (
      SELECT course_id FROM course_enrollments 
      WHERE student_id = auth.uid()
    ) OR
    course_id IN (
      SELECT id FROM courses WHERE instructor_id = auth.uid()
    )
  );

-- Assignment Submissions
ALTER TABLE assignment_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Students see own submissions" ON assignment_submissions
  FOR SELECT USING (student_id = auth.uid());

CREATE POLICY "Teachers see course submissions" ON assignment_submissions
  FOR SELECT USING (
    assignment_id IN (
      SELECT a.id FROM assignments a
      JOIN courses c ON a.course_id = c.id
      WHERE c.instructor_id = auth.uid()
    )
  );
```

---

## 📁 Configuration Supabase Storage

### Buckets de stockage

```sql
-- Créer les buckets de stockage
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('avatars', 'avatars', true),
  ('course-materials', 'course-materials', false),
  ('assignment-files', 'assignment-files', false),
  ('video-recordings', 'video-recordings', false),
  ('forum-attachments', 'forum-attachments', false);
```

### Policies de stockage

```sql
-- Avatars - public access
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects
  FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'avatars' AND 
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Course Materials - restricted access
CREATE POLICY "Course materials for enrolled users" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'course-materials' AND
    (storage.foldername(name))[1]::uuid IN (
      SELECT course_id FROM course_enrollments WHERE student_id = auth.uid()
      UNION
      SELECT id FROM courses WHERE instructor_id = auth.uid()
    )
  );

-- Assignment Files - very restricted
CREATE POLICY "Assignment files for students and teachers" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'assignment-files' AND (
      -- Students can only see their own submissions
      auth.uid()::text = (storage.foldername(name))[2] OR
      -- Teachers can see submissions for their courses
      (storage.foldername(name))[1]::uuid IN (
        SELECT a.id FROM assignments a
        JOIN courses c ON a.course_id = c.id
        WHERE c.instructor_id = auth.uid()
      )
    )
  );
```

---

## 🔧 Functions et Triggers Utiles

### Fonction pour calculer la progression d'un cours

```sql
CREATE OR REPLACE FUNCTION calculate_course_progress(enrollment_id uuid)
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
  WHERE ce.id = enrollment_id AND cm.is_published = true;
  
  -- Compter les modules complétés
  SELECT COUNT(*)
  INTO completed_modules
  FROM course_progress cp
  WHERE cp.enrollment_id = enrollment_id AND cp.completed_at IS NOT NULL;
  
  -- Calculer le pourcentage
  IF total_modules > 0 THEN
    progress_percentage := (completed_modules * 100) / total_modules;
  ELSE
    progress_percentage := 0;
  END IF;
  
  -- Mettre à jour l'inscription
  UPDATE course_enrollments 
  SET progress = progress_percentage
  WHERE id = enrollment_id;
  
  RETURN progress_percentage;
END;
$$;
```

### Trigger pour mettre à jour automatiquement la progression

```sql
CREATE OR REPLACE FUNCTION update_course_progress_trigger()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  PERFORM calculate_course_progress(NEW.enrollment_id);
  RETURN NEW;
END;
$$;

CREATE TRIGGER course_progress_update_trigger
  AFTER INSERT OR UPDATE ON course_progress
  FOR EACH ROW
  EXECUTE FUNCTION update_course_progress_trigger();
```

### Fonction pour créer des notifications automatiques

```sql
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
```

---

## 📈 Index et Optimisations

### Index critiques pour les performances

```sql
-- Index pour les requêtes fréquentes
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_profiles_active ON profiles(is_active) WHERE is_active = true;

CREATE INDEX idx_courses_published ON courses(is_published) WHERE is_published = true;
CREATE INDEX idx_courses_instructor ON courses(instructor_id);
CREATE INDEX idx_courses_category ON courses(category_id);

CREATE INDEX idx_enrollments_student ON course_enrollments(student_id);
CREATE INDEX idx_enrollments_course ON course_enrollments(course_id);
CREATE INDEX idx_enrollments_active ON course_enrollments(course_id, student_id) WHERE status = 'active';

CREATE INDEX idx_assignments_course ON assignments(course_id);
CREATE INDEX idx_assignments_due ON assignments(due_date) WHERE due_date > NOW();

CREATE INDEX idx_submissions_assignment ON assignment_submissions(assignment_id);
CREATE INDEX idx_submissions_student ON assignment_submissions(student_id);

CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_timestamp ON messages(sent_at DESC);

CREATE INDEX idx_notifications_user_unread ON notifications(user_id) WHERE is_read = false;
CREATE INDEX idx_activity_logs_user_date ON user_activity_logs(user_id, created_at DESC);
```

---

## 🚀 Configuration et Déploiement

### Variables d'environnement requises

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# External Integrations
ZOOM_API_KEY=your_zoom_api_key
ZOOM_API_SECRET=your_zoom_api_secret
SENDGRID_API_KEY=your_sendgrid_key

# Storage
NEXT_PUBLIC_SUPABASE_STORAGE_URL=your_storage_url
```

### Configuration Supabase dans Next.js

```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
import { Database } from '../types/supabase'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// For server-side operations
export const supabaseAdmin = createClient<Database>(
  supabaseUrl, 
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)
```

---

## 📋 Checklist de Migration

### Phase 1: Configuration initiale
- [ ] Créer projet Supabase
- [ ] Configurer authentification (providers, redirects)
- [ ] Créer toutes les tables avec types ENUM
- [ ] Configurer Row Level Security sur toutes les tables
- [ ] Créer les buckets de stockage avec policies

### Phase 2: Functions et triggers
- [ ] Créer les fonctions utilitaires (progression, notifications)
- [ ] Implémenter les triggers automatiques
- [ ] Tester les policies RLS avec différents rôles
- [ ] Optimiser avec les index appropriés

### Phase 3: Intégration Frontend
- [ ] Migrer le système d'auth vers Supabase Auth
- [ ] Remplacer les mock data par des vraies requêtes
- [ ] Implémenter les mutations (CRUD operations)
- [ ] Tester les uploads de fichiers

### Phase 4: Features avancées
- [ ] Intégrer les APIs externes (Zoom, SendGrid)
- [ ] Implémenter le système de notifications temps réel
- [ ] Optimiser les performances avec caching
- [ ] Tests complets et debugging

---

Ce guide d'architecture Supabase fournit une base solide pour transformer le prototype ES BTP Moodle en une application production-ready. L'architecture est conçue pour être scalable, sécurisée et performante, tout en conservant la flexibilité nécessaire pour les évolutions futures.