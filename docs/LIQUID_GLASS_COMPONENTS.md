# 🌊 Liquid Glass Components - KLASSCI

## Vue d'ensemble

Les **Liquid Glass Components** apportent un design moderne et sophistiqué inspiré du glassmorphism à la plateforme KLASSCI Moodle. Ces composants réutilisables offrent une expérience visuelle premium avec des effets de transparence, de flou et des animations fluides.

## 🎨 Design Philosophy

Le système Liquid Glass repose sur :
- **Transparence dynamique** avec backdrop-blur
- **Gradients fluides** bleu/indigo/violet
- **Animations subtiles** avec Framer Motion
- **Profondeur visuelle** avec des orbes flottants
- **Cohérence esthétique** dans toute l'interface

## 📦 Composants Disponibles

### `LiquidGlassBackground`
Arrière-plan principal avec effets atmosphériques et orbes flottants animés.

```tsx
import { LiquidGlassBackground } from '@/components/ui'

<LiquidGlassBackground variant="dark" className="min-h-screen">
  {/* Votre contenu */}
</LiquidGlassBackground>
```

**Props:**
- `variant`: `'default' | 'dark' | 'blue'`
- `className`: Classes CSS supplémentaires
- `children`: Contenu à afficher

### `LiquidGlassCard`
Cartes avec effet de verre liquide et blur personnalisable.

```tsx
import { LiquidGlassCard } from '@/components/ui'

<LiquidGlassCard variant="large" opacity={10} blur="xl">
  <h2>Contenu de la carte</h2>
</LiquidGlassCard>
```

**Props:**
- `variant`: `'default' | 'compact' | 'large'`
- `blur`: `'sm' | 'md' | 'lg' | 'xl'`
- `opacity`: Niveau d'opacité (0-100)
- `className`: Classes CSS supplémentaires

### `LiquidGlassButton`
Boutons avec effet glassmorphism et animations de hover.

```tsx
import { LiquidGlassButton } from '@/components/ui'

<LiquidGlassButton 
  variant="primary" 
  size="lg"
  onClick={() => console.log('Clicked!')}
>
  <Icon className="w-5 h-5 mr-2" />
  Cliquez ici
</LiquidGlassButton>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'ghost'`
- `size`: `'sm' | 'md' | 'lg'`
- `onClick`: Fonction de callback
- `disabled`: État désactivé
- `className`: Classes CSS supplémentaires

### `LiquidGlassInput`
Champs de saisie transparents avec icônes et labels.

```tsx
import { LiquidGlassInput } from '@/components/ui'

<LiquidGlassInput
  label="Email"
  type="email"
  placeholder="votre@email.com"
  icon={<Mail className="w-5 h-5" />}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
```

**Props:**
- `label`: Label du champ
- `type`: Type d'input HTML
- `placeholder`: Texte d'aide
- `icon`: Icône à afficher
- `value`: Valeur contrôlée
- `onChange`: Fonction de callback
- `required`: Champ obligatoire

### `LiquidGlassSelect`
Champs de sélection transparents avec dropdown personnalisé et style glassmorphism.

```tsx
import { LiquidGlassSelect } from '@/components/ui'

<LiquidGlassSelect
  label="Rôle utilisateur"
  placeholder="Sélectionnez un rôle"
  value={selectedRole}
  onChange={(e) => setSelectedRole(e.target.value)}
  icon={<Shield className="w-5 h-5" />}
  options={[
    { value: 'student', label: 'Étudiant' },
    { value: 'teacher', label: 'Enseignant' },
    { value: 'admin', label: 'Administrateur' }
  ]}
  required
/>
```

**Props:**
- `label`: Label du champ (optionnel)
- `options`: Tableau d'objets `{ value: string, label: string }`
- `value`: Valeur sélectionnée
- `onChange`: Fonction de callback pour les changements
- `icon`: Icône à afficher (optionnel)
- `placeholder`: Texte d'aide par défaut
- `required`: Champ obligatoire
- `className`: Classes CSS supplémentaires

### `LiquidGlassStatCard`
Cartes statistiques avec indicateurs de tendance et couleurs personnalisées.

```tsx
import { LiquidGlassStatCard } from '@/components/ui'

<LiquidGlassStatCard
  title="Utilisateurs Actifs"
  value={156}
  trend="up"
  change="+12% vs mois dernier"
  icon={<Users className="w-6 h-6" />}
  color="blue"
  delay={0.1}
/>
```

**Props:**
- `title`: Titre de la statistique
- `value`: Valeur à afficher
- `trend`: `'up' | 'down' | 'neutral'`
- `change`: Texte d'évolution
- `icon`: Icône de la statistique
- `color`: `'blue' | 'green' | 'purple' | 'orange' | 'red'`
- `delay`: Délai d'animation

### `LiquidGlassStatsGrid`
Grille responsive pour organiser les cartes statistiques.

```tsx
import { LiquidGlassStatsGrid, LiquidGlassStatCard } from '@/components/ui'

<LiquidGlassStatsGrid columns={4}>
  {stats.map((stat, index) => (
    <LiquidGlassStatCard key={stat.title} {...stat} delay={index * 0.1} />
  ))}
</LiquidGlassStatsGrid>
```

**Props:**
- `columns`: `2 | 3 | 4` - Nombre de colonnes
- `className`: Classes CSS supplémentaires
- `children`: Cartes statistiques

### `FloatingOrbe`
Orbes flottants animés pour l'ambiance visuelle.

```tsx
import { FloatingOrbe } from '@/components/ui'

<FloatingOrbe 
  size="lg" 
  position="top-right" 
  color="blue" 
  delay={0} 
/>
```

**Props:**
- `size`: `'sm' | 'md' | 'lg' | 'xl'`
- `position`: `'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'`
- `color`: `'blue' | 'indigo' | 'purple'`
- `delay`: Délai d'animation

## 🎯 Utilisation Pratique

### Dashboard Complet

```tsx
import {
  LiquidGlassBackground,
  LiquidGlassCard,
  LiquidGlassButton,
  LiquidGlassInput,
  LiquidGlassSelect,
  LiquidGlassStatsGrid,
  LiquidGlassStatCard,
  FloatingOrbe
} from '@/components/ui'

export default function Dashboard() {
  return (
    <LiquidGlassBackground variant="dark">
      {/* Orbes d'ambiance */}
      <FloatingOrbe size="lg" position="top-right" color="blue" delay={0} />
      <FloatingOrbe size="md" position="bottom-left" color="indigo" delay={1} />
      
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <LiquidGlassCard variant="large" className="mb-8">
          <div className="flex justify-between items-center">
            <h1 className="text-4xl font-black text-white">Dashboard</h1>
            <LiquidGlassButton variant="primary">
              Action
            </LiquidGlassButton>
          </div>
        </LiquidGlassCard>

        {/* Statistiques */}
        <LiquidGlassStatsGrid columns={4}>
          {/* Vos cartes statistiques */}
        </LiquidGlassStatsGrid>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Vos sections */}
        </div>
      </div>
    </LiquidGlassBackground>
  )
}
```

### Modal Glassmorphism

```tsx
{showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div 
      className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
      onClick={() => setShowModal(false)}
    />
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      className="relative z-10 w-full max-w-md"
    >
      <LiquidGlassCard variant="default">
        {/* Contenu du modal */}
      </LiquidGlassCard>
    </motion.div>
  </div>
)}
```

## 🎨 Palette de Couleurs

### Couleurs Principales
- **Blue**: `from-blue-400/20 to-blue-600/20`
- **Indigo**: `from-indigo-400/20 to-indigo-600/20`
- **Purple**: `from-purple-400/20 to-purple-600/20`
- **Green**: `from-green-400/20 to-emerald-600/20`
- **Orange**: `from-orange-400/20 to-amber-600/20`

### Couleurs de Texte
- **Primaire**: `text-white`
- **Secondaire**: `text-blue-200`
- **Accent**: `text-blue-300`

## 🔧 Personnalisation

### Couleurs Personnalisées

```tsx
// Ajout d'une nouvelle couleur dans LiquidGlassStatCard
const getColorClasses = () => {
  switch (color) {
    case 'custom': return 'from-pink-400/20 to-rose-400/20'
    // ... autres couleurs
  }
}
```

### Variantes Personnalisées

```tsx
// Extension de LiquidGlassCard
const getPaddingClass = () => {
  switch (variant) {
    case 'custom': return 'p-16'
    // ... autres variantes
  }
}
```

## 📱 Responsive Design

Tous les composants sont **responsive** par défaut :
- **Mobile**: Design compact avec animations réduites
- **Tablet**: Layout adaptatif avec grilles flexibles
- **Desktop**: Pleine puissance des effets visuels

## ⚡ Performance

### Optimisations Intégrées
- **Animations GPU** avec transform et opacity
- **Lazy loading** des effets coûteux
- **Debounce** des interactions utilisateur
- **Memoization** des calculs complexes

### Bonnes Pratiques
```tsx
// ✅ Bon
<LiquidGlassStatCard delay={index * 0.1} />

// ❌ À éviter
<LiquidGlassStatCard delay={Math.random()} />
```

## 🧪 Tests

### Tests de Rendu
```tsx
import { render } from '@testing-library/react'
import { LiquidGlassButton } from '@/components/ui'

test('renders button with text', () => {
  render(<LiquidGlassButton>Test</LiquidGlassButton>)
  expect(screen.getByText('Test')).toBeInTheDocument()
})
```

## 📚 Exemples Complets

Consultez les implémentations complètes dans :
- `/app/dashboard/admin/page.tsx` - Dashboard admin complet
- `/app/auth/login/page.tsx` - Page de connexion originale
- `/components/ui/LiquidGlass.tsx` - Composants de base

## 🔄 Migration

### Depuis les Composants Klassci Standard
```tsx
// Avant
<KlassciCard title="Stats">
  <KlassciButton variant="primary">Action</KlassciButton>
</KlassciCard>

// Après
<LiquidGlassCard variant="default">
  <h2 className="text-white font-black mb-4">Stats</h2>
  <LiquidGlassButton variant="primary">Action</LiquidGlassButton>
</LiquidGlassCard>
```

## 🚀 Feuille de Route

### Prochaines Fonctionnalités
- [ ] `LiquidGlassTable` - Tableaux avec effet verre
- [ ] `LiquidGlassNavigation` - Navigation glassmorphism
- [ ] `LiquidGlassChart` - Graphiques transparents
- [ ] `LiquidGlassToast` - Notifications flottantes

### Améliorations Prévues
- [ ] Support des thèmes sombres/clairs
- [ ] Animations plus fluides
- [ ] Accessibilité renforcée
- [ ] Mode haute performance

---

**🌊 Liquid Glass Components - Créés pour KLASSCI Moodle**  
*Transformez votre interface avec la beauté du glassmorphism moderne*