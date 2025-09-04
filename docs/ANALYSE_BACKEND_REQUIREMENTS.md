# Analyse des Besoins Backend - Plateforme Moodle ES BTP

## 🎯 Vue d'ensemble

Cette analyse identifie tous les besoins backend nécessaires pour transformer le prototype frontend existant en une plateforme LMS fonctionnelle avec Supabase comme solution backend.

## 🔐 Système d'Authentification et Autorisation

### Authentification
- **Inscription utilisateur** avec validation email
- **Connexion** avec email/mot de passe
- **Réinitialisation mot de passe** avec token temporaire
- **Session management** avec JWT
- **Logout sécurisé**

### Autorisation basée sur les rôles (RBAC)
- **Admin** : Accès complet, gestion utilisateurs, statistiques globales
- **Teacher** : Création cours, gestion étudiants, planification sessions
- **Student** : Accès cours assignés, participation activités

### Tables Supabase requises
```sql
-- Table auth.users (native Supabase)
-- Table profiles
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  role TEXT CHECK (role IN ('admin', 'teacher', 'student')),
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  birth_date DATE,
  domain TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 👥 Gestion des Utilisateurs

### Fonctionnalités requises
- **CRUD utilisateurs** (admin only)
- **Gestion des profils** utilisateur
- **Attribution de rôles**
- **Recherche et filtrage** utilisateurs
- **Statistiques utilisateurs**

### APIs nécessaires
```javascript
// API Routes requises
/api/users/
  GET /          // Liste utilisateurs (paginé)
  POST /         // Créer utilisateur
  PUT /:id       // Modifier utilisateur
  DELETE /:id    // Supprimer utilisateur
  GET /stats     // Statistiques utilisateurs
```

## 📚 Système de Cours

### Gestion des cours
- **CRUD cours** complet
- **Attribution instructeurs**
- **Inscription étudiants**
- **Progression tracking**
- **Système de catégories**

### Structure de données
```sql
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES categories(id),
  instructor_id UUID REFERENCES profiles(id),
  thumbnail_url TEXT,
  duration_hours INTEGER,
  level TEXT CHECK (level IN ('beginner', 'intermediate', 'advanced')),
  price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE course_enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  student_id UUID REFERENCES profiles(id),
  enrolled_at TIMESTAMP DEFAULT NOW(),
  progress INTEGER DEFAULT 0,
  completed_at TIMESTAMP
);

CREATE TABLE course_modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  content TEXT,
  video_url TEXT,
  order_index INTEGER,
  duration_minutes INTEGER
);
```

## 📝 Système d'Activités

### Types d'activités
1. **Devoirs (Assignments)**
2. **Quiz/QCM**
3. **Enquêtes (Surveys)**

### Tables requises
```sql
CREATE TABLE assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  due_date TIMESTAMP,
  max_points INTEGER,
  assignment_type TEXT CHECK (assignment_type IN ('individual', 'group', 'presentation')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE assignment_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assignment_id UUID REFERENCES assignments(id),
  student_id UUID REFERENCES profiles(id),
  file_url TEXT,
  submission_text TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  grade INTEGER,
  feedback TEXT
);

CREATE TABLE quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  description TEXT,
  time_limit_minutes INTEGER,
  total_points INTEGER,
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE quiz_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID REFERENCES quizzes(id),
  question_text TEXT NOT NULL,
  question_type TEXT CHECK (question_type IN ('multiple_choice', 'true_false', 'open_text')),
  correct_answer TEXT,
  points INTEGER,
  order_index INTEGER
);
```

## 🎥 Système de Visioconférence

### Fonctionnalités principales
- **Planification sessions**
- **Gestion sessions live**
- **Enregistrement et replay**
- **Intégrations externes** (Zoom, Teams, Meet)

### Structure de données
```sql
CREATE TABLE video_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  instructor_id UUID REFERENCES profiles(id),
  course_id UUID REFERENCES courses(id),
  scheduled_at TIMESTAMP,
  duration_minutes INTEGER,
  platform TEXT CHECK (platform IN ('zoom', 'teams', 'meet', 'webex')),
  meeting_url TEXT,
  meeting_id TEXT,
  passcode TEXT,
  status TEXT CHECK (status IN ('scheduled', 'live', 'ended', 'cancelled')),
  recording_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE session_participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES video_sessions(id),
  user_id UUID REFERENCES profiles(id),
  joined_at TIMESTAMP,
  left_at TIMESTAMP,
  duration_minutes INTEGER
);
```

## 💬 Système de Communication

### Forums
- **Forums par cours** et forum général
- **Posts et réponses**
- **Système de likes**
- **Modération**

### Messagerie
- **Messages privés**
- **Conversations de groupe**
- **Pièces jointes**
- **Statuts de lecture**

### Tables requises
```sql
CREATE TABLE forums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id), -- NULL pour forum général
  title TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE forum_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  forum_id UUID REFERENCES forums(id),
  user_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  is_pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  is_group BOOLEAN DEFAULT false,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID REFERENCES conversations(id),
  sender_id UUID REFERENCES profiles(id),
  content TEXT NOT NULL,
  attachment_url TEXT,
  sent_at TIMESTAMP DEFAULT NOW()
);
```

## 📅 Système de Calendrier

### Fonctionnalités
- **Événements académiques**
- **Rappels automatiques**
- **Synchronisation calendriers externes**
- **Vues multiples** (mois, semaine, jour)

### Structure de données
```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  event_type TEXT CHECK (event_type IN ('course', 'assignment', 'exam', 'meeting', 'holiday')),
  start_date TIMESTAMP NOT NULL,
  end_date TIMESTAMP,
  course_id UUID REFERENCES courses(id),
  created_by UUID REFERENCES profiles(id),
  is_recurring BOOLEAN DEFAULT false,
  recurrence_pattern JSONB
);
```

## 📊 Système de Statistiques et Analytics

### Métriques nécessaires
- **Progression cours** par étudiant
- **Engagement utilisateurs**
- **Performance quiz/devoirs**
- **Utilisation plateforme**
- **Statistiques vidéoconférences**

### Tables de tracking
```sql
CREATE TABLE user_activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  activity_type TEXT,
  resource_type TEXT,
  resource_id UUID,
  duration_seconds INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE course_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  course_id UUID REFERENCES courses(id),
  module_id UUID REFERENCES course_modules(id),
  completed_at TIMESTAMP,
  time_spent_seconds INTEGER
);
```

## 📁 Système de Gestion de Fichiers

### Fonctionnalités requises
- **Upload sécurisé** avec validation
- **Storage organisé** par type/cours
- **Contrôle d'accès** aux fichiers
- **Optimisation images/vidéos**

### Configuration Supabase Storage
```javascript
// Buckets requis
buckets: [
  'course-materials',    // Documents de cours
  'user-avatars',       // Photos de profil
  'assignment-files',   // Fichiers devoirs
  'video-recordings',   // Enregistrements sessions
  'forum-attachments'   // Pièces jointes forums
]
```

## 🔔 Système de Notifications

### Types de notifications
- **Email notifications** (Supabase + service tiers)
- **In-app notifications** temps réel
- **Push notifications** (optionnel)

### Structure de données
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  content TEXT,
  type TEXT,
  is_read BOOLEAN DEFAULT false,
  action_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔌 Intégrations Externes

### Services requis
1. **Email Service** (Supabase Auth + SendGrid/Mailgun)
2. **Visioconférence APIs**
   - Zoom API
   - Microsoft Teams API
   - Google Meet API
   - Webex API
3. **File Processing** (images, vidéos)
4. **Payment Gateway** (Stripe - optionnel)

## 🛡️ Sécurité et Performance

### Sécurité
- **Row Level Security (RLS)** sur toutes les tables
- **Validation input** côté serveur
- **Rate limiting** sur les APIs
- **CORS configuration**
- **SQL injection protection**

### Performance
- **Database indexing** stratégique
- **Pagination** pour listes longues
- **Caching** avec Redis (optionnel)
- **CDN** pour fichiers statiques
- **Optimisation requêtes**

## 🚀 Architecture API Recommandée

### Structure des routes API
```
/api/auth/          # Authentification
/api/users/         # Gestion utilisateurs
/api/courses/       # Gestion cours
/api/activities/    # Devoirs, quiz, surveys
/api/video/         # Visioconférences
/api/forums/        # Forums de discussion
/api/messages/      # Messagerie
/api/calendar/      # Calendrier
/api/files/         # Upload/download
/api/notifications/ # Notifications
/api/stats/         # Statistiques
```

### Middleware requis
- **Authentication middleware**
- **Authorization middleware** (rôles)
- **Validation middleware**
- **Error handling middleware**
- **Logging middleware**

## 📋 Priorisation du Développement

### Phase 1 - Core (4-6 semaines)
1. ✅ **Authentification et profiles**
2. ✅ **CRUD utilisateurs et cours**
3. ✅ **Système d'inscription cours**
4. ✅ **Progression tracking basique**

### Phase 2 - Activités (3-4 semaines)
1. ✅ **Système de devoirs**
2. ✅ **Quiz et évaluations**
3. ✅ **Upload de fichiers**
4. ✅ **Notifications basiques**

### Phase 3 - Communication (3-4 semaines)
1. ✅ **Forums de discussion**
2. ✅ **Messagerie privée**
3. ✅ **Calendrier d'événements**

### Phase 4 - Avancé (4-6 semaines)
1. ✅ **Système visioconférence**
2. ✅ **Analytics et statistiques**
3. ✅ **Intégrations externes**
4. ✅ **Optimisations performance**

---

*Cette analyse constitue la base technique pour le développement de la partie backend de la plateforme ES BTP Moodle avec Supabase.*