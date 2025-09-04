#!/bin/bash

echo "🌱 Seed des utilisateurs KLASSCI dans PostgreSQL..."

# Configuration PostgreSQL
DB_HOST="localhost"
DB_PORT="5432"
DB_NAME="moodle_es_btp"
DB_USER="postgres"
DB_PASSWORD="postgres"

# Exécuter le script de seed
PGPASSWORD=$DB_PASSWORD psql -h $DB_HOST -p $DB_PORT -U $DB_USER -d $DB_NAME -f seed-users.sql

echo "✅ Seed terminé ! Utilisateurs disponibles :"
echo "   👑 Admin: admin@klassci.com / admin123"
echo "   👩‍🏫 Teacher: teacher@klassci.com / teacher123"  
echo "   🎓 Student: student@klassci.com / student123"
echo ""
echo "🚀 Vous pouvez maintenant vous connecter avec ces comptes !"