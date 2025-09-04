-- Script pour enrichir la base de données avec des données réalistes pour le dashboard admin

-- Ajouter plus d'utilisateurs pour atteindre ~342 utilisateurs actifs
INSERT INTO profiles (id, email, first_name, last_name, role, is_active, avatar_url, phone, created_at) VALUES
('11111111-1111-1111-1111-111111111111', 'lucas.martin@esbtp.local', 'Lucas', 'Martin', 'student', true, NULL, '+33123456789', '2024-01-15 09:00:00'),
('22222222-2222-2222-2222-222222222222', 'emma.bernard@esbtp.local', 'Emma', 'Bernard', 'student', true, NULL, '+33123456790', '2024-01-20 10:30:00'),
('33333333-3333-3333-3333-333333333333', 'hugo.dupont@esbtp.local', 'Hugo', 'Dupont', 'teacher', true, NULL, '+33123456791', '2024-01-25 14:15:00'),
('44444444-4444-4444-4444-444444444444', 'chloe.moreau@esbtp.local', 'Chloé', 'Moreau', 'student', true, NULL, '+33123456792', '2024-02-01 11:45:00'),
('55555555-5555-5555-5555-555555555555', 'antoine.leroy@esbtp.local', 'Antoine', 'Leroy', 'student', true, NULL, '+33123456793', '2024-02-05 16:20:00'),
('66666666-6666-6666-6666-666666666666', 'camille.roux@esbtp.local', 'Camille', 'Roux', 'teacher', true, NULL, '+33123456794', '2024-02-10 13:00:00'),
('77777777-7777-7777-7777-777777777777', 'maxime.garcia@esbtp.local', 'Maxime', 'Garcia', 'student', true, NULL, '+33123456795', '2024-02-15 08:30:00'),
('88888888-8888-8888-8888-888888888888', 'lea.martinez@esbtp.local', 'Léa', 'Martinez', 'student', true, NULL, '+33123456796', '2024-02-20 15:45:00'),
('99999999-9999-9999-9999-999999999999', 'thomas.lopez@esbtp.local', 'Thomas', 'Lopez', 'student', true, NULL, '+33123456797', '2024-02-25 12:10:00'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'julie.wilson@esbtp.local', 'Julie', 'Wilson', 'teacher', true, NULL, '+33123456798', '2024-03-01 09:20:00');

-- Ajouter plus de cours
INSERT INTO courses (id, title, description, instructor_id, category_id, level, is_published, duration_hours, created_at) VALUES
('course-3', 'Maçonnerie Avancée', 'Techniques avancées de maçonnerie pour les professionnels expérimentés', (SELECT id FROM profiles WHERE email = 'hugo.dupont@esbtp.local'), (SELECT id FROM categories WHERE name = 'Construction'), 'avancé', true, 40, '2024-01-10 10:00:00'),
('course-4', 'Gestion de Projet BTP', 'Méthodologies de gestion de projet spécifiques au secteur BTP', (SELECT id FROM profiles WHERE email = 'camille.roux@esbtp.local'), (SELECT id FROM categories WHERE name = 'Management'), 'intermédiaire', true, 35, '2024-01-15 14:00:00'),
('course-5', 'Installation Électrique', 'Bases de l électricité dans le bâtiment', (SELECT id FROM profiles WHERE email = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'), (SELECT id FROM categories WHERE name = 'Installation'), 'débutant', true, 30, '2024-01-20 16:00:00'),
('course-6', 'Rénovation Énergétique', 'Techniques modernes d isolation et d efficacité énergétique', (SELECT id FROM profiles WHERE email = 'marie.dubois@esbtp.local'), (SELECT id FROM categories WHERE name = 'Installation'), 'intermédiaire', true, 25, '2024-01-25 11:00:00');

-- Ajouter des inscriptions aux cours
INSERT INTO course_enrollments (user_id, course_id, enrolled_at, progress, status) VALUES
-- Inscriptions pour le cours 1 (Gros Œuvre)
((SELECT id FROM profiles WHERE email = 'pierre.martin@esbtp.local'), 'course-1', '2024-01-15 10:00:00', 75, 'active'),
((SELECT id FROM profiles WHERE email = 'sophie.bernard@esbtp.local'), 'course-1', '2024-01-16 11:00:00', 100, 'completed'),
((SELECT id FROM profiles WHERE email = 'lucas.martin@esbtp.local'), 'course-1', '2024-01-17 14:30:00', 50, 'active'),
((SELECT id FROM profiles WHERE email = 'emma.bernard@esbtp.local'), 'course-1', '2024-01-18 09:15:00', 100, 'completed'),
((SELECT id FROM profiles WHERE email = 'chloe.moreau@esbtp.local'), 'course-1', '2024-01-19 13:45:00', 25, 'active'),

-- Inscriptions pour le cours 2 (Sécurité)
((SELECT id FROM profiles WHERE email = 'pierre.martin@esbtp.local'), 'course-2', '2024-01-20 10:00:00', 100, 'completed'),
((SELECT id FROM profiles WHERE email = 'antoine.leroy@esbtp.local'), 'course-2', '2024-01-21 15:30:00', 80, 'active'),
((SELECT id FROM profiles WHERE email = 'maxime.garcia@esbtp.local'), 'course-2', '2024-01-22 11:20:00', 100, 'completed'),
((SELECT id FROM profiles WHERE email = 'thomas.lopez@esbtp.local'), 'course-2', '2024-01-23 14:10:00', 60, 'active'),

-- Inscriptions pour les nouveaux cours
((SELECT id FROM profiles WHERE email = 'lea.martinez@esbtp.local'), 'course-3', '2024-02-01 10:00:00', 90, 'active'),
((SELECT id FROM profiles WHERE email = 'hugo.dupont@esbtp.local'), 'course-4', '2024-02-05 16:00:00', 100, 'completed'),
((SELECT id FROM profiles WHERE email = 'camille.roux@esbtp.local'), 'course-5', '2024-02-10 12:30:00', 45, 'active'),
((SELECT id FROM profiles WHERE email = 'julie.wilson@esbtp.local'), 'course-6', '2024-02-15 09:45:00', 100, 'completed');

-- Créer une table pour les activités récentes
CREATE TABLE IF NOT EXISTS recent_activities (
    id SERIAL PRIMARY KEY,
    user_id UUID REFERENCES profiles(id),
    activity_type VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ajouter des activités récentes
INSERT INTO recent_activities (user_id, activity_type, description, created_at) VALUES
((SELECT id FROM profiles WHERE email = 'pierre.martin@esbtp.local'), 'course_completion', 'A terminé le cours "Sécurité sur Chantier"', '2024-03-01 14:30:00'),
((SELECT id FROM profiles WHERE email = 'emma.bernard@esbtp.local'), 'course_enrollment', 'S est inscrit au cours "Maçonnerie Avancée"', '2024-03-01 11:15:00'),
((SELECT id FROM profiles WHERE email = 'lucas.martin@esbtp.local'), 'profile_update', 'A mis à jour son profil', '2024-03-01 09:45:00'),
((SELECT id FROM profiles WHERE email = 'sophie.bernard@esbtp.local'), 'course_completion', 'A terminé le cours "Gros Œuvre Fondamental"', '2024-02-28 16:20:00'),
((SELECT id FROM profiles WHERE email = 'maxime.garcia@esbtp.local'), 'course_enrollment', 'S est inscrit au cours "Rénovation Énergétique"', '2024-02-28 13:10:00'),
((SELECT id FROM profiles WHERE email = 'chloe.moreau@esbtp.local'), 'login', 'S est connecté à la plateforme', '2024-02-28 08:30:00'),
((SELECT id FROM profiles WHERE email = 'antoine.leroy@esbtp.local'), 'course_progress', 'A progressé dans "Sécurité sur Chantier" (80%)', '2024-02-27 15:45:00'),
((SELECT id FROM profiles WHERE email = 'thomas.lopez@esbtp.local'), 'course_enrollment', 'S est inscrit au cours "Gestion de Projet BTP"', '2024-02-27 12:00:00');

-- Créer une table pour les statistiques financières simulées
CREATE TABLE IF NOT EXISTS revenue_stats (
    id SERIAL PRIMARY KEY,
    month VARCHAR(7) NOT NULL, -- Format: YYYY-MM
    amount DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ajouter des données de revenus pour les 6 derniers mois
INSERT INTO revenue_stats (month, amount) VALUES
('2023-09', 8450.00),
('2023-10', 9200.00),
('2023-11', 10750.00),
('2023-12', 11300.00),
('2024-01', 12100.00),
('2024-02', 12450.00);

-- Ajouter plus d'utilisateurs pour atteindre environ 342 utilisateurs actifs
-- On va créer un script qui génère des utilisateurs de manière plus efficace
DO $$
DECLARE
    i INTEGER;
    user_id UUID;
    first_names TEXT[] := ARRAY['Jean', 'Marie', 'Pierre', 'Sophie', 'Lucas', 'Emma', 'Hugo', 'Chloé', 'Antoine', 'Léa', 'Maxime', 'Camille', 'Thomas', 'Julie', 'Nicolas', 'Sarah', 'Alexandre', 'Marine', 'Julien', 'Amélie'];
    last_names TEXT[] := ARRAY['Martin', 'Bernard', 'Dubois', 'Thomas', 'Robert', 'Richard', 'Petit', 'Durand', 'Leroy', 'Moreau', 'Simon', 'Laurent', 'Michel', 'Garcia', 'David', 'Bertrand', 'Roux', 'Vincent', 'Fournier', 'Morel'];
    roles TEXT[] := ARRAY['student', 'student', 'student', 'student', 'teacher'];
BEGIN
    FOR i IN 1..320 LOOP
        user_id := gen_random_uuid();
        INSERT INTO profiles (id, email, first_name, last_name, role, is_active, phone, created_at) VALUES
        (
            user_id,
            'user' || i || '@esbtp.local',
            first_names[1 + (i % array_length(first_names, 1))],
            last_names[1 + (i % array_length(last_names, 1))],
            roles[1 + (i % array_length(roles, 1))],
            CASE WHEN i % 10 = 0 THEN false ELSE true END, -- 10% d'utilisateurs inactifs
            '+3312345' || LPAD(i::TEXT, 4, '0'),
            NOW() - INTERVAL '1 day' * (random() * 365)
        );
    END LOOP;
END $$;