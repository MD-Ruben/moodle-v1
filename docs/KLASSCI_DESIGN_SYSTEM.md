# 🎨 KLASSCI Design System

## Vue d'ensemble

Le design system KLASSCI est conçu pour créer une expérience utilisateur moderne, cohérente et accessible pour la plateforme d'apprentissage BTP. Il combine élégance, fonctionnalité et performance pour offrir la meilleure expérience possible aux enseignants, étudiants et administrateurs.

## 🎯 Principes de Design

### 1. **Modernité & Innovation**
- Design contemporain avec des éléments visuels avancés
- Utilisation de gradients, glassmorphism et animations fluides
- Interface épurée mais riche en informations

### 2. **Cohérence Visuelle**
- Palette de couleurs unifiée
- Typologie harmonieuse
- Espacements et proportions standardisés
- Iconographie cohérente

### 3. **Accessibilité & Inclusivité**
- Contrastes respectant les standards WCAG 2.1
- Navigation au clavier complète
- Support des lecteurs d'écran
- Zones de clic appropriées (minimum 44px)

### 4. **Performance & Optimisation**
- Chargement optimisé des ressources
- Animations performantes (GPU)
- Code CSS et JS minifié
- Images optimisées (WebP, lazy loading)

---

## 🎨 Palette de Couleurs

### Couleurs Primaires

```css
:root {
  /* Couleurs principales */
  --primary: #0453cb;          /* Bleu principal KLASSCI */
  --secondary: #1b64d4;        /* Bleu secondaire */
  
  /* Couleurs d'accent */
  --accent-blue: #06b6d4;      /* Cyan moderne */
  --accent-orange: #f97316;    /* Orange énergique */
  --accent-purple: #8b5cf6;    /* Violet créatif */
  
  /* Couleurs système */
  --success: #10b981;          /* Vert succès */
  --warning: #f59e0b;          /* Jaune attention */
  --error: #ef4444;            /* Rouge erreur */
  --info: #3b82f6;             /* Bleu information */
  
  /* Arrière-plans */
  --background: #f1f5f9;       /* Fond principal */
  --surface: #ffffff;          /* Surface cartes */
  --surface-elevated: #fafafa; /* Surface élevée */
  
  /* Textes */
  --text-primary: #111827;     /* Texte principal */
  --text-secondary: #6b7280;   /* Texte secondaire */
  --text-disabled: #9ca3af;    /* Texte désactivé */
}
```

### Utilisation des Couleurs

#### Couleur Primaire (#0453cb)
- **Usage** : Actions principales, liens, éléments de navigation
- **Contexte** : Boutons CTA, liens actifs, indicateurs de progression
- **Évitez** : Texte sur fond clair (contraste insuffisant)

```css
/* Exemples d'utilisation */
.btn-klassci.primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
}

.klassci-link {
  color: var(--primary);
}
```

#### Couleurs d'Accent
- **Bleu Cyan** : Informations, badges, statistiques
- **Orange** : Actions urgentes, notifications importantes
- **Violet** : Éléments créatifs, fonctionnalités avancées

#### Couleurs Système
```css
/* États de validation */
.success { color: var(--success); }
.warning { color: var(--warning); }
.error { color: var(--error); }
.info { color: var(--info); }
```

---

## 📝 Typographie

### Hiérarchie Typographique

```css
/* Polices système optimisées */
.klassci-font-family {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 
               'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
}

/* Titres */
.klassci-h1 {
  font-size: 2.5rem;    /* 40px */
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.klassci-h2 {
  font-size: 2rem;      /* 32px */
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

.klassci-h3 {
  font-size: 1.5rem;    /* 24px */
  font-weight: 600;
  line-height: 1.3;
}

.klassci-h4 {
  font-size: 1.25rem;   /* 20px */
  font-weight: 600;
  line-height: 1.4;
}

/* Corps de texte */
.klassci-body-large {
  font-size: 1.125rem;  /* 18px */
  font-weight: 400;
  line-height: 1.6;
}

.klassci-body {
  font-size: 1rem;      /* 16px */
  font-weight: 400;
  line-height: 1.5;
}

.klassci-body-small {
  font-size: 0.875rem;  /* 14px */
  font-weight: 400;
  line-height: 1.4;
}

/* Texte utilitaire */
.klassci-caption {
  font-size: 0.75rem;   /* 12px */
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}
```

### Usage Typographique

- **Titres** : Utiliser la hiérarchie pour structurer l'information
- **Corps de texte** : Privilégier 16px minimum pour la lisibilité
- **Textes d'action** : Utiliser des poids plus élevés (600-700)
- **Métadonnées** : Utiliser la taille caption avec couleur secondaire

---

## 📏 Espacements & Grille

### Système d'Espacement

```css
/* Échelle d'espacement (basée sur 4px) */
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
}
```

### Grille & Layout

```css
/* Container principal */
.klassci-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 var(--space-6);
}

/* Grilles standard */
.klassci-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.klassci-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}

.klassci-grid-dashboard {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: var(--space-8);
}

/* Responsive */
@media (max-width: 1024px) {
  .klassci-grid-dashboard {
    grid-template-columns: 1fr;
    gap: var(--space-6);
  }
}
```

---

## 🎪 Composants de Base

### Cartes (Cards)

```css
.klassci-card {
  background: var(--surface);
  border-radius: 16px;
  padding: var(--space-6);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.klassci-card:hover {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* Variants de cartes */
.klassci-card.elevated {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.klassci-card.outlined {
  border: 2px solid var(--primary);
  box-shadow: none;
}

.klassci-card.filled {
  background: linear-gradient(135deg, 
    rgba(4, 83, 203, 0.05) 0%, 
    rgba(27, 100, 212, 0.05) 100%);
}
```

### Boutons

```css
.btn-klassci {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  border-radius: 12px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border: none;
  text-decoration: none;
  min-height: 44px; /* Accessibilité */
}

/* Variants de boutons */
.btn-klassci.primary {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(4, 83, 203, 0.3);
}

.btn-klassci.primary:hover {
  box-shadow: 0 6px 20px rgba(4, 83, 203, 0.4);
  transform: translateY(-1px);
}

.btn-klassci.secondary {
  background: var(--surface);
  color: var(--text-primary);
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.btn-klassci.secondary:hover {
  background: var(--surface-elevated);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
```

---

## 🎭 États & Interactions

### États Interactifs

```css
/* États de focus (accessibilité) */
.klassci-interactive:focus {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}

/* États de hover */
.klassci-hoverable {
  transition: all 0.2s ease;
}

.klassci-hoverable:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* États désactivés */
.klassci-disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

/* États de chargement */
.klassci-loading {
  position: relative;
  pointer-events: none;
}

.klassci-loading::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  margin: -10px 0 0 -10px;
  border: 2px solid var(--primary);
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

---

## 🎬 Animations & Transitions

### Principes d'Animation

1. **Subtilité** : Les animations doivent améliorer l'UX sans distraire
2. **Performance** : Utiliser `transform` et `opacity` pour les animations GPU
3. **Accessibilité** : Respecter `prefers-reduced-motion`

### Animations Standard

```css
/* Courbes d'animation optimisées */
:root {
  --ease-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.6, 1);
  --ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Animations d'entrée */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Animations de micro-interactions */
.klassci-pulse {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Respect des préférences utilisateur */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 📱 Design Responsive

### Breakpoints

```css
/* Breakpoints KLASSCI */
:root {
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  --breakpoint-2xl: 1536px;
}

/* Approche mobile-first */
.klassci-responsive {
  /* Mobile par défaut */
  padding: var(--space-4);
}

@media (min-width: 768px) {
  .klassci-responsive {
    /* Tablette */
    padding: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .klassci-responsive {
    /* Desktop */
    padding: var(--space-8);
  }
}
```

### Composants Adaptatifs

```css
/* Navigation responsive */
.klassci-nav {
  /* Mobile : navigation réduite */
  display: flex;
  flex-direction: column;
}

@media (min-width: 1024px) {
  .klassci-nav {
    /* Desktop : navigation complète */
    flex-direction: row;
    align-items: center;
  }
}

/* Grilles adaptatives */
.klassci-grid-adaptive {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: 1fr; /* Mobile */
}

@media (min-width: 768px) {
  .klassci-grid-adaptive {
    grid-template-columns: repeat(2, 1fr); /* Tablette */
    gap: var(--space-6);
  }
}

@media (min-width: 1024px) {
  .klassci-grid-adaptive {
    grid-template-columns: repeat(3, 1fr); /* Desktop */
    gap: var(--space-8);
  }
}
```

---

## ♿ Accessibilité

### Standards Respectés

- **WCAG 2.1 AA** : Niveau de conformité minimum
- **Contraste** : Minimum 4.5:1 pour le texte normal, 3:1 pour le texte large
- **Navigation clavier** : Tous les éléments interactifs accessibles
- **Lecteurs d'écran** : Support ARIA complet

### Implémentation

```css
/* Contrastes validés */
.klassci-text-high-contrast {
  color: #111827; /* Contraste 16.9:1 sur blanc */
}

.klassci-text-medium-contrast {
  color: #374151; /* Contraste 9.6:1 sur blanc */
}

/* Focus visible pour la navigation clavier */
.klassci-focus-visible:focus-visible {
  outline: 3px solid var(--primary);
  outline-offset: 2px;
  box-shadow: 0 0 0 3px rgba(4, 83, 203, 0.1);
}

/* Zones de clic accessibles */
.klassci-touch-target {
  min-height: 44px;
  min-width: 44px;
}

/* Texte alternatif pour les éléments visuels */
.klassci-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

---

## 🛠 Outils & Workflow

### Outils Recommandés

1. **Design** : Figma avec tokens de design
2. **Développement** : Tailwind CSS + CSS Variables
3. **Tests** : Axe DevTools pour l'accessibilité
4. **Performance** : Lighthouse pour l'optimisation

### Workflow de Développement

```bash
# 1. Installation des dépendances design
npm install @tailwindcss/forms @tailwindcss/typography

# 2. Configuration Tailwind avec tokens KLASSCI
# tailwind.config.js

# 3. Import du CSS KLASSCI
# app/klassci-moderne.css

# 4. Tests d'accessibilité
npm run test:a11y

# 5. Optimisation des performances
npm run build:optimize
```

---

## 📊 Métriques & Performance

### Objectifs de Performance

- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Cumulative Layout Shift** : < 0.1
- **First Input Delay** : < 100ms

### Optimisations Implémentées

```css
/* Optimisations CSS */
.klassci-optimized {
  /* Utilisation de GPU pour les animations */
  transform: translateZ(0);
  will-change: transform;
}

/* Chargement critique des polices */
@font-face {
  font-family: 'Inter';
  font-display: swap; /* Évite le FOIT */
  src: url('/fonts/inter.woff2') format('woff2');
}

/* Lazy loading des images */
.klassci-image {
  loading: lazy;
  decoding: async;
}
```

---

## 🔄 Évolution & Maintenance

### Versioning

Le design system KLASSCI suit le versioning sémantique :
- **Major** : Changements breaking
- **Minor** : Nouvelles fonctionnalités
- **Patch** : Bug fixes et améliorations

### Roadmap

#### Version 1.1
- [ ] Mode sombre complet
- [ ] Composants de graphiques avancés
- [ ] Système de thématisation étendu

#### Version 1.2
- [ ] Composants de réalité augmentée (BTP)
- [ ] Intégration vidéo 3D
- [ ] Outils collaboratifs temps réel

#### Version 2.0
- [ ] Refonte architecture CSS-in-JS
- [ ] Web Components natifs
- [ ] PWA complète

---

## 📚 Ressources Complémentaires

### Documentation Technique
- [Guide des Composants KLASSCI](./KLASSCI_COMPONENTS_GUIDE.md)
- [Architecture Backend](./ANALYSE_BACKEND_REQUIREMENTS.md)
- [Guide de Démarrage Rapide](./DEMARRAGE_RAPIDE.md)

### Références Design
- [Material Design 3](https://m3.material.io/)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

*Design System KLASSCI - Créé pour la plateforme d'apprentissage BTP moderne*
*Version 1.0 - Dernière mise à jour : Janvier 2025*