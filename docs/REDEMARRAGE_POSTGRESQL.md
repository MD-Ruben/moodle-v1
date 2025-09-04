# 🚀 Redémarrage PostgreSQL - Instructions

## ⚠️ Situation actuelle
- Docker n'est plus accessible depuis l'environnement
- PostgreSQL doit être redémarré pour tester les vraies données
- Tous les mocks ont été supprimés (comme demandé)

## 🔧 Pour redémarrer PostgreSQL

### Option 1 : Via Docker Desktop (Windows)
1. Ouvre **Docker Desktop** sur Windows
2. Va dans l'onglet **Containers**
3. Cherche le container `moodle-v1-db-1`
4. Clique sur **Start** s'il est arrêté

### Option 2 : Via terminal Windows (PowerShell/CMD)
```powershell
# Aller dans le dossier du projet
cd C:\xampp\htdocs\moodle-v1

# Redémarrer PostgreSQL
docker-compose -f docker-compose.minimal.yml up -d

# Vérifier que ça fonctionne
docker ps
```

### Option 3 : Via WSL avec Docker configuré
```bash
# Dans WSL, configurer Docker
export DOCKER_HOST=tcp://localhost:2375

# Puis redémarrer
cd /mnt/c/xampp/htdocs/moodle-v1
docker-compose -f docker-compose.minimal.yml up -d
```

## ✅ Comment vérifier que PostgreSQL est prêt

### Test 1 : Vérifier le container
```bash
docker ps | grep postgres
# Devrait montrer le container en cours d'exécution
```

### Test 2 : Tester la connexion depuis Next.js
```bash
curl http://localhost:3000/api/admin/stats
# Devrait retourner: {"active_users":4,"completed_courses":0,...}
```

### Test 3 : Tester les activités (vides au départ)
```bash
curl http://localhost:3000/api/admin/recent-activities
# Devrait retourner: []
```

## 🎯 Une fois PostgreSQL redémarré

### Test de création d'utilisateur
1. Va sur **http://localhost:3000/dashboard/admin**
2. Clique sur "Créer un utilisateur"
3. Remplis le formulaire
4. L'activité récente devrait apparaître automatiquement

### Vérification manuelle
```bash
# Vérifier que l'activité a été créée
curl http://localhost:3000/api/admin/recent-activities
# Devrait maintenant contenir l'activité de création
```

## 🗃️ État actuel de la base

Quand PostgreSQL redémarre, tu auras :
- ✅ **4 utilisateurs** (admin, marie, pierre, sophie)
- ✅ **6 cours** créés
- ✅ **0 activité récente** (table vide)
- ✅ **0 inscription cours** (pour l'instant)

**Parfait pour tester step by step !**

## 🚨 Important
- Plus de mocks = **vraies données seulement**
- Les erreurs de connexion sont normales si PostgreSQL n'est pas démarré
- Une fois PostgreSQL prêt, tout devrait fonctionner immédiatement