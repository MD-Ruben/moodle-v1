#!/bin/bash

# Script de démarrage Supabase local pour ES BTP Moodle
echo "🚀 Démarrage de Supabase local pour ES BTP Moodle..."

# Vérifier que Docker fonctionne
if ! docker info >/dev/null 2>&1; then
    echo "❌ Docker n'est pas en cours d'exécution. Veuillez démarrer Docker Desktop."
    exit 1
fi

# Charger les variables d'environnement
if [ -f .env.supabase ]; then
    echo "📋 Chargement des variables d'environnement..."
    export $(cat .env.supabase | grep -v '^#' | xargs)
else
    echo "❌ Fichier .env.supabase introuvable"
    exit 1
fi

# Créer les dossiers nécessaires
mkdir -p volumes/db volumes/api volumes/storage volumes/functions volumes/logs

# Démarrer les services un par un pour éviter les problèmes
echo "🗄️  Démarrage de PostgreSQL..."
docker-compose -f docker-compose.supabase.yml --env-file .env.supabase up -d db

echo "⏳ Attente du démarrage de PostgreSQL (30s)..."
sleep 30

echo "🔐 Démarrage des services Auth..."
docker-compose -f docker-compose.supabase.yml --env-file .env.supabase up -d auth rest

echo "⏳ Attente du démarrage des services (15s)..."
sleep 15

echo "🌐 Démarrage de Kong (API Gateway)..."
docker-compose -f docker-compose.supabase.yml --env-file .env.supabase up -d kong

echo "⏳ Attente du démarrage de Kong (10s)..."
sleep 10

echo "📊 Démarrage de Supabase Studio..."
docker-compose -f docker-compose.supabase.yml --env-file .env.supabase up -d meta studio

echo "🎯 Démarrage des services restants..."
docker-compose -f docker-compose.supabase.yml --env-file .env.supabase up -d

echo ""
echo "✅ Supabase local démarré !"
echo ""
echo "📍 URLs d'accès :"
echo "   🎛️  Supabase Studio: http://localhost:54324"
echo "   🔌 API URL: http://localhost:54322"
echo "   🗄️  Database: postgresql://postgres:postgres@localhost:54333/postgres"
echo ""
echo "🔑 Clés d'API :"
echo "   Anon Key: ${ANON_KEY}"
echo "   Service Role Key: ${SERVICE_ROLE_KEY}"
echo ""
echo "Pour arrêter Supabase : docker-compose -f docker-compose.supabase.yml down"