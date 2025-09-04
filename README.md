# 🏗️ KLASSCI Moodle - Plateforme d'Apprentissage BTP

[![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.0-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![Turbopack](https://img.shields.io/badge/Turbopack-Enabled-ff6154)](https://turbo.build/pack)

Une plateforme moderne de formation en ligne dédiée aux métiers du **Bâtiment et Travaux Publics**, construite avec Next.js 14 et le design system **Liquid Glass**.

## ✨ Fonctionnalités Principales

### 🎓 **Multi-Rôles**
- **Étudiants** : Accès aux cours, suivi de progression, remise de devoirs
- **Enseignants** : Création de cours, gestion des étudiants, évaluations
- **Administrateurs** : Gestion globale, statistiques, paramètres système

### 🌊 **Design Liquid Glass**
- **Glassmorphism moderne** avec effets de transparence
- **Animations fluides** avec Framer Motion
- **Responsive design** adaptatif sur tous supports
- **Composants réutilisables** optimisés

### 🚀 **Technologies Avancées**
- **Next.js 14** avec App Router
- **Turbopack** pour des performances optimales
- **TypeScript** pour la robustesse du code
- **Supabase** pour la base de données et l'authentification

## 🛠️ Installation

### Prérequis
- **Node.js** >= 18.0.0
- **npm** ou **yarn** ou **pnpm**
- **Git**

### Installation Rapide

```bash
# Cloner le projet
git clone https://github.com/votre-username/klassci-moodle.git
cd klassci-moodle

# Installer les dépendances
npm install

# Configuration de l'environnement
cp .env.example .env.local

# Démarrer en développement (avec Turbopack)
npm run dev
```

Le serveur démarre sur `http://localhost:3000` 🚀

### Variables d'Environnement

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 📁 Structure du Projet

```
klassci-moodle/
├── 📱 app/                          # App Router Next.js 14
│   ├── 🏠 (dashboard)/
│   │   ├── admin/                   # Dashboard administrateur
│   │   ├── teacher/                 # Dashboard enseignant
│   │   └── student/                 # Dashboard étudiant
│   ├── 🔐 auth/                     # Authentification
│   ├── 📚 courses/                  # Gestion des cours
│   ├── 👥 users/                    # Gestion des utilisateurs
│   ├── 📊 statistics/               # Statistiques
│   ├── 🎥 videoconference/          # Visioconférence
│   └── ⚙️ api/                      # API Routes
├── 🧩 components/                   # Composants réutilisables
│   ├── ui/                          # Composants UI de base
│   │   ├── LiquidGlass.tsx          # 🌊 Composants Liquid Glass
│   │   ├── LiquidGlassStats.tsx     # 📊 Stats glassmorphism
│   │   ├── KlassciCard.tsx          # 🃏 Cartes KLASSCI
│   │   └── index.ts                 # 📦 Exports centralisés
│   └── dashboard/                   # Composants dashboard
├── 📚 lib/                          # Utilitaires et services
├── 🎨 styles/                       # Styles globaux
├── 🔧 types/                        # Types TypeScript
└── 📖 docs/                         # Documentation
```

## 🌊 Liquid Glass Design System

Notre système de design unique basé sur le **glassmorphism** offre une expérience visuelle premium.

### Composants Disponibles

```tsx
import {
  LiquidGlassBackground,    // 🌌 Arrière-plan avec orbes
  LiquidGlassCard,         // 🃏 Cartes transparentes
  LiquidGlassButton,       // 🔘 Boutons glassmorphism
  LiquidGlassInput,        // ✏️ Champs de saisie
  LiquidGlassSelect,       // 📋 Sélecteurs dropdown
  LiquidGlassStatCard,     // 📊 Cartes statistiques
  FloatingOrbe             // ⚪ Orbes flottants
} from '@/components/ui'
```

### Exemple d'Utilisation

```tsx
<LiquidGlassBackground variant="dark">
  <LiquidGlassCard variant="large">
    <h1 className="text-white font-black">KLASSCI Dashboard</h1>
    <LiquidGlassButton variant="primary">
      Action Principale
    </LiquidGlassButton>
  </LiquidGlassCard>
</LiquidGlassBackground>
```

**📚 Documentation complète**: [`LIQUID_GLASS_COMPONENTS.md`](./LIQUID_GLASS_COMPONENTS.md)

## 🎯 Scripts Disponibles

```bash
# 🚀 Développement avec Turbopack (recommandé)
npm run dev

# 🏗️ Build de production
npm run build

# ▶️ Démarrage production
npm run start

# 🔍 Linting
npm run lint

# 🔧 Vérification des types
npm run type-check
```

## 🏛️ Architecture

### Frontend
- **Framework** : Next.js 14 avec App Router
- **Styling** : Tailwind CSS + Composants Liquid Glass
- **Animations** : Framer Motion
- **État** : React Hooks + Context API
- **Types** : TypeScript strict

### Backend  
- **API** : Next.js API Routes + Supabase
- **Base de données** : PostgreSQL via Supabase
- **Authentification** : Supabase Auth
- **Stockage** : Supabase Storage
- **Temps réel** : Supabase Realtime

### Déploiement
- **Hébergement** : Vercel (recommandé)
- **Base de données** : Supabase Cloud
- **CDN** : Vercel Edge Network
- **Monitoring** : Vercel Analytics

## 👥 Rôles et Permissions

| Rôle | Dashboard | Cours | Utilisateurs | Stats | Système |
|------|-----------|--------|--------------|-------|---------|
| 👨‍🎓 **Étudiant** | ✅ | 👁️ Vue | ❌ | 👁️ Perso | ❌ |
| 👨‍🏫 **Enseignant** | ✅ | ✅ Gestion | 👁️ Étudiants | ✅ Classes | ❌ |
| 👨‍💼 **Admin** | ✅ | ✅ Tous | ✅ Tous | ✅ Global | ✅ |

## 📊 Fonctionnalités par Module

### 🎓 **Gestion des Cours**
- Création et édition de cours
- Upload de ressources (PDF, vidéos, images)
- Planification des sessions
- Suivi de progression
- Évaluations et quiz

### 👥 **Gestion des Utilisateurs**
- Inscription et authentification
- Profils utilisateur détaillés
- Gestion des rôles et permissions
- Système de notifications

### 🎥 **Visioconférence**
- Sessions en direct intégrées
- Enregistrement des cours
- Replay des sessions
- Chat intégré

### 📊 **Statistiques Avancées**
- Dashboard analytics en temps réel
- Rapports de progression
- Métriques d'engagement
- Export de données

## 🔐 Sécurité

### Authentification et Autorisation
- **Authentification** : JWT + Session-based
- **Autorisation** : Role-Based Access Control (RBAC)
- **Protection CSRF** : Tokens intégrés
- **Validation** : Schemas TypeScript + Zod
- **Sanitisation** : Input validation côté client/serveur

### Gestion des Mots de Passe
- **Génération automatique** : Format standardisé "Bonjour@{année}"
- **Politique de sécurité** : Changement obligatoire à la première connexion
- **Utilitaires intégrés** : Fonctions de génération sécurisées
- **Audit et traçabilité** : Logs des créations et modifications

```typescript
import { generateDefaultPassword } from '@/lib/utils/password'

// Génération automatique pour nouveaux utilisateurs
const temporaryPassword = generateDefaultPassword() // "Bonjour@2025"
```

## 🚀 Optimisations Performance

### Développement
- **Turbopack** : Bundler ultra-rapide
- **Hot Reload** : Modifications instantanées
- **Tree Shaking** : Bundle optimisé
- **Code Splitting** : Chargement paresseux

### Production
- **Static Generation** : Pages pré-rendues
- **Image Optimization** : Next.js Image Component
- **Caching** : Headers optimisés
- **Compression** : Gzip/Brotli

## 📚 Documentation

- **📋 Guide de Démarrage** : [`DEMARRAGE_RAPIDE.md`](./DEMARRAGE_RAPIDE.md)
- **🌊 Composants Liquid Glass** : [`LIQUID_GLASS_COMPONENTS.md`](./LIQUID_GLASS_COMPONENTS.md)
- **🔐 Utilitaires de Mots de Passe** : [`PASSWORD_UTILS_GUIDE.md`](./PASSWORD_UTILS_GUIDE.md)
- **🏛️ Architecture Supabase** : [`SUPABASE_ARCHITECTURE_GUIDE.md`](./SUPABASE_ARCHITECTURE_GUIDE.md)
- **🎨 Design System** : [`KLASSCI_DESIGN_SYSTEM.md`](./KLASSCI_DESIGN_SYSTEM.md)
- **📋 Cahier des Charges** : [`PRD_PLATEFORME_ES_BTP_MOODLE.md`](./PRD_PLATEFORME_ES_BTP_MOODLE.md)

## 🔧 Configuration Avancée

### Turbopack (Recommandé)

Le projet utilise **Turbopack** par défaut pour des performances optimales :

```json
// package.json
{
  "scripts": {
    "dev": "next dev --turbo"
  }
}
```

### Variables d'Environnement Avancées

```env
# Performance
NEXT_PUBLIC_VERCEL_ENV=development
NODE_ENV=development

# Features
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_PWA=true

# API
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=your-secret-key
```

## 🤝 Contribution

1. **Fork** le projet
2. **Créer** une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. **Commiter** les changements (`git commit -m 'Ajout nouvelle fonctionnalité'`)
4. **Pusher** sur la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. **Ouvrir** une Pull Request

### Standards de Code

```bash
# Linting automatique
npm run lint

# Formatage avec Prettier
npm run format

# Tests
npm run test

# Build de vérification
npm run build
```

## 🐛 Dépannage

### Problèmes Courants

#### Serveur de développement lent
```bash
# Utiliser Turbopack (déjà configuré)
npm run dev # utilise automatiquement --turbo
```

#### Erreurs de types TypeScript
```bash
# Vérifier les types
npm run type-check

# Redémarrer le serveur TS
# VS Code: Ctrl+Shift+P > "TypeScript: Restart TS Server"
```

#### Problèmes de cache
```bash
# Nettoyer le cache Next.js
rm -rf .next

# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

## 🎉 Dernières Améliorations

### ✨ Version Actuelle - Améliorations UI/UX
- [x] **🎨 Police Poppins** : Intégration complète de Google Fonts Poppins pour une typographie moderne
- [x] **📋 LiquidGlassSelect** : Nouveau composant de sélection avec style glassmorphism
- [x] **🔐 Génération de mots de passe** : Système automatique "Bonjour@{année}" pour les nouveaux utilisateurs
- [x] **⚡ Turbopack** : Optimisation du serveur de développement pour des compilations 50-70% plus rapides
- [x] **🌊 Design System étendu** : Composants Liquid Glass enrichis et documentés

### 🛡️ Améliorations de Sécurité
- [x] **Mots de passe standardisés** : Format uniforme et régénération automatique
- [x] **Validation de rôles** : Dropdown sécurisé pour éviter les erreurs de saisie
- [x] **Documentation sécurité** : Guide complet des utilitaires de mots de passe

## 📈 Roadmap

### Version 1.1
- [ ] 📱 Application mobile (React Native)
- [ ] 🔍 Recherche avancée avec indexation
- [ ] 📧 Système de notifications email
- [ ] 🎨 Thèmes personnalisables

### Version 1.2
- [ ] 🤖 IA pour recommandations de cours
- [ ] 📊 Analytics avancées
- [ ] 🌐 Internationalisation (i18n)
- [ ] 🔗 Intégrations tierces (Teams, Zoom)

## 📞 Support

- **📧 Email** : support@klassci.com
- **📚 Documentation** : [docs.klassci.com](https://docs.klassci.com)
- **🐛 Issues** : [GitHub Issues](https://github.com/votre-username/klassci-moodle/issues)
- **💬 Discussions** : [GitHub Discussions](https://github.com/votre-username/klassci-moodle/discussions)

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [`LICENSE`](./LICENSE) pour plus de détails.

---

<div align="center">

**🏗️ Développé avec ❤️ pour l'apprentissage BTP moderne**

[![KLASSCI](https://img.shields.io/badge/KLASSCI-Moodle-0453cb?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMTMuMDkgOC4yNkwyMCA5TDEzLjA5IDE1Ljc0TDEyIDIyTDEwLjkxIDE1Ljc0TDQgOUwxMC45MSA4LjI2TDEyIDJaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K)](https://klassci.com)

</div>