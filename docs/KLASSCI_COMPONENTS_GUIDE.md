# 🎨 Guide des Composants KLASSCI

Ce guide présente tous les composants réutilisables du design system KLASSCI pour la plateforme Moodle BTP.

## 📚 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Installation et Usage](#installation-et-usage)
- [Composants UI](#composants-ui)
- [Composants Dashboard](#composants-dashboard)
- [Exemples d'usage](#exemples-dusage)
- [Personnalisation](#personnalisation)

## Vue d'ensemble

Le design system KLASSCI fournit une suite complète de composants réutilisables avec :
- ✨ Design moderne et bold
- 🎯 Cohérence visuelle
- 🔧 Haute personnalisation
- 📱 Responsive par défaut
- ♿ Accessibilité intégrée

## Installation et Usage

### Import des composants

```typescript
// Composants UI génériques
import { 
  KlassciCard, 
  KlassciModal, 
  KlassciNavbar,
  KlassciButton,
  KlassciTable
} from '@/components/ui'

// Composants de formulaires
import { 
  KlassciInputField,
  KlassciSelectField,
  KlassciTextareaField 
} from '@/components/ui'

// Composants dashboard
import { 
  DashboardNavbar,
  PlanningCard,
  TasksCard 
} from '@/components/dashboard'
```

---

## 🧩 Composants UI

### KlassciCard

Composant de carte flexible et polyvalent.

#### Props principales

```typescript
interface KlassciCardProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  icon?: React.ReactNode
  variant?: 'default' | 'elevated' | 'outlined' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  isPressable?: boolean
  onPress?: () => void
  animate?: boolean
  actions?: CardAction[]
}
```

#### Exemples

```jsx
// Carte basique
<KlassciCard title="Mon Titre" subtitle="Sous-titre">
  <p>Contenu de la carte</p>
</KlassciCard>

// Carte interactive avec actions
<KlassciCard
  title="Cours BTP"
  icon={<BookOpen className="w-5 h-5" />}
  variant="elevated"
  isPressable
  onPress={() => console.log('Carte cliquée')}
  actions={[
    {
      label: "Modifier",
      icon: <Edit className="w-4 h-4" />,
      onClick: () => handleEdit()
    }
  ]}
>
  <p>Contenu du cours</p>
</KlassciCard>

// Carte avec animation
<KlassciCard
  title="Statistiques"
  animate={true}
  delay={0.2}
  variant="filled"
>
  <div>Données statistiques</div>
</KlassciCard>
```

### KlassciModal

Modal réutilisable avec différents variants.

#### Props principales

```typescript
interface KlassciModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: React.ReactNode
  variant?: 'default' | 'confirmation' | 'form' | 'info' | 'warning' | 'error' | 'success'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full'
  actions?: ModalAction[]
}
```

#### Exemples

```jsx
// Modal de confirmation
<KlassciModal
  isOpen={isOpen}
  onClose={onClose}
  title="Confirmer la suppression"
  variant="confirmation"
  actions={[
    {
      label: "Annuler",
      variant: "secondary",
      onClick: onClose
    },
    {
      label: "Supprimer",
      variant: "danger",
      onClick: handleDelete,
      loading: isDeleting
    }
  ]}
>
  <p>Êtes-vous sûr de vouloir supprimer cet élément ?</p>
</KlassciModal>

// Modal de formulaire
<KlassciModal
  isOpen={isFormOpen}
  onClose={closeForm}
  title="Nouveau cours"
  variant="form"
  size="lg"
>
  <form>
    <KlassciInputField
      name="title"
      label="Titre du cours"
      value={formData.title}
      onChange={handleFormChange}
      required
    />
    {/* Plus de champs */}
  </form>
</KlassciModal>
```

### KlassciNavbar

Navigation universelle pour toutes les pages.

#### Props principales

```typescript
interface NavbarProps {
  title: string
  subtitle?: string
  user: NavbarUser
  variant?: 'dashboard' | 'page' | 'auth'
  showSearch?: boolean
  showNotifications?: boolean
  notificationCount?: number
  actions?: React.ReactNode[]
}
```

#### Exemples

```jsx
// Navbar de dashboard
<KlassciNavbar
  title="KLASSCI Moodle"
  subtitle="Tableau de bord enseignant"
  user={{
    name: "Marie Dubois",
    role: "Professeur",
    initials: "MD"
  }}
  variant="dashboard"
  showSearch={true}
  showNotifications={true}
  notificationCount={5}
/>

// Navbar de page simple
<KlassciNavbar
  title="Gestion des cours"
  user={user}
  variant="page"
  showBackButton={true}
  backHref="/dashboard"
/>
```

### KlassciButton

Bouton avec variants KLASSCI.

#### Props principales

```typescript
interface KlassciButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning'
  size?: 'sm' | 'md' | 'lg'
  onPress?: () => void
  href?: string
  startContent?: React.ReactNode
  endContent?: React.ReactNode
  isLoading?: boolean
  animate?: boolean
}
```

#### Exemples

```jsx
// Boutons de base
<KlassciButton variant="primary">
  Enregistrer
</KlassciButton>

<KlassciButton 
  variant="secondary" 
  startContent={<Plus className="w-4 h-4" />}
>
  Ajouter
</KlassciButton>

// Bouton lien
<KlassciButton href="/courses" variant="outline">
  Voir les cours
</KlassciButton>

// Bouton avec chargement
<KlassciButton 
  variant="success"
  isLoading={isSaving}
  onPress={handleSave}
>
  {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
</KlassciButton>
```

### KlassciTable

Tableau avancé avec tri, recherche et pagination.

#### Props principales

```typescript
interface KlassciTableProps {
  data: any[]
  columns: TableColumn[]
  rowKey: string
  searchable?: boolean
  sortable?: boolean
  paginated?: boolean
  rowsPerPage?: number
  actions?: TableAction[]
  selectionMode?: 'none' | 'single' | 'multiple'
}
```

#### Exemples

```jsx
const columns = [
  { key: 'name', label: 'Nom', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Rôle' },
  { key: 'status', label: 'Statut' }
]

const actions = [
  {
    key: 'edit',
    label: 'Modifier',
    icon: <Edit className="w-4 h-4" />,
    onAction: (user) => editUser(user)
  },
  {
    key: 'delete',
    label: 'Supprimer',
    icon: <Trash className="w-4 h-4" />,
    color: 'danger',
    onAction: (user) => deleteUser(user)
  }
]

<KlassciTable
  data={users}
  columns={columns}
  rowKey="id"
  searchable={true}
  sortable={true}
  paginated={true}
  rowsPerPage={10}
  actions={actions}
  selectionMode="multiple"
  searchPlaceholder="Rechercher un utilisateur..."
/>
```

---

## 📋 Composants de Formulaires

### KlassciInputField

```jsx
<KlassciInputField
  name="email"
  label="Adresse email"
  type="email"
  placeholder="vous@exemple.com"
  value={formData.email}
  onChange={handleChange}
  required
  helperText="Utilisez votre email professionnel"
/>
```

### KlassciSelectField

```jsx
<KlassciSelectField
  name="category"
  label="Catégorie"
  placeholder="Choisir une catégorie"
  value={selectedCategory}
  onChange={handleChange}
  options={[
    { key: 'gros-oeuvre', label: 'Gros Œuvre' },
    { key: 'second-oeuvre', label: 'Second Œuvre' }
  ]}
  required
/>
```

### KlassciTextareaField

```jsx
<KlassciTextareaField
  name="description"
  label="Description"
  placeholder="Décrivez le cours..."
  value={description}
  onChange={handleChange}
  rows={4}
  required
/>
```

### KlassciCheckboxField

```jsx
// Checkbox simple
<KlassciCheckboxField
  name="terms"
  label="J'accepte les conditions d'utilisation"
  value={acceptedTerms}
  onChange={handleChange}
/>

// Checkboxes multiples
<KlassciCheckboxField
  name="permissions"
  label="Permissions"
  value={selectedPermissions}
  onChange={handleChange}
  options={[
    { key: 'read', label: 'Lecture' },
    { key: 'write', label: 'Écriture' },
    { key: 'admin', label: 'Administration' }
  ]}
/>
```

---

## 🏠 Composants Dashboard

### DashboardNavbar

Navigation spécialisée pour les tableaux de bord.

```jsx
<DashboardNavbar
  user={{
    name: "Marie Dubois",
    role: "Professeur Senior BTP",
    initials: "MD"
  }}
  title="KLASSCI Moodle"
  subtitle="Plateforme d'apprentissage moderne"
  searchPlaceholder="Rechercher un cours..."
  notificationCount={4}
  onSearch={handleSearch}
/>
```

### PlanningCard

Affichage du planning avec événements.

```jsx
const events = [
  {
    title: "Cours Gros Œuvre",
    time: "14:00",
    participants: 35,
    type: "course"
  },
  {
    title: "Réunion pédagogique",
    time: "16:00",
    participants: 8,
    type: "meeting"
  }
]

<PlanningCard 
  events={events} 
  delay={0.1}
/>
```

### TasksCard

Affichage des tâches avec priorités.

```jsx
const tasks = [
  {
    task: "Corriger les devoirs Sécurité",
    priority: "high",
    dueDate: "Aujourd'hui"
  },
  {
    task: "Préparer cours Techniques",
    priority: "medium",
    dueDate: "Demain"
  }
]

<TasksCard 
  tasks={tasks} 
  delay={0.2}
/>
```

### ActivitiesCard

Affichage des activités récentes.

```jsx
const activities = [
  {
    type: "student",
    title: "5 nouveaux étudiants inscrits",
    course: "Gros Œuvre",
    time: "Il y a 1h"
  },
  {
    type: "assignment",
    title: "15 devoirs à corriger",
    course: "Sécurité Chantier",
    time: "Il y a 3h"
  }
]

<ActivitiesCard 
  activities={activities} 
  delay={0.3}
/>
```

### QuickActionsCard

Actions rapides avec icônes colorées.

```jsx
const actions = [
  {
    icon: MessageSquare,
    label: "Messages",
    href: "/messaging",
    color: "emerald"
  },
  {
    icon: BarChart3,
    label: "Statistiques",
    href: "/statistics",
    color: "blue"
  }
]

<QuickActionsCard 
  actions={actions} 
  delay={0.4}
/>
```

---

## 🎨 Personnalisation

### Variables CSS KLASSCI

```css
:root {
  --primary: #0453cb;
  --secondary: #1b64d4;
  --accent-blue: #06b6d4;
  --accent-orange: #f97316;
  --success: #10b981;
  --background: #f1f5f9;
}
```

### Classes CSS disponibles

- `.klassci-card` - Style de carte de base
- `.klassci-card-header` - En-tête de carte
- `.klassci-card-body` - Corps de carte
- `.btn-klassci` - Style de bouton de base
- `.btn-klassci.primary` - Bouton principal
- `.btn-klassci.secondary` - Bouton secondaire
- `.klassci-dashboard` - Container dashboard
- `.klassci-stat-card` - Carte de statistiques

### Thématisation

```jsx
// Personnaliser les couleurs
<KlassciCard
  className="bg-gradient-to-r from-purple-500 to-pink-500"
  variant="filled"
>
  Contenu personnalisé
</KlassciCard>

// Personnaliser l'icône et couleur de la navbar
<KlassciNavbar
  icon={<CustomIcon />}
  iconBg="from-purple-600 to-pink-600"
  // ... autres props
/>
```

---

## 💡 Bonnes Pratiques

### 1. Cohérence visuelle
- Utilisez toujours les variants KLASSCI
- Respectez la palette de couleurs définie
- Maintenez des espacements cohérents

### 2. Performance
- Les composants utilisent le lazy loading
- Les animations sont optimisées
- La recherche et le tri sont débounced

### 3. Accessibilité
- Tous les composants suivent les standards ARIA
- Navigation au clavier supportée
- Contrastes respectés

### 4. Responsive
- Tous les composants sont mobile-first
- Utilisation de Tailwind CSS pour la responsivité
- Tests sur différentes tailles d'écran

---

## 🔧 Dépannage

### Problèmes courants

1. **Composants ne s'affichent pas**
   ```bash
   # Vérifier les imports
   import { KlassciCard } from '@/components/ui'
   
   # Vérifier que le CSS est importé
   import '@/app/klassci-moderne.css'
   ```

2. **Styles non appliqués**
   ```jsx
   // S'assurer que le wrapper dashboard est utilisé
   <div className="klassci-dashboard">
     {/* Vos composants */}
   </div>
   ```

3. **TypeScript errors**
   ```typescript
   // Importer les types si nécessaire
   import type { KlassciCardProps } from '@/components/ui/KlassciCard'
   ```

---

## 📈 Roadmap

- [ ] Composants de graphiques
- [ ] Composants de calendrier
- [ ] Système de thèmes sombres
- [ ] Composants de chat
- [ ] Tests unitaires complets
- [ ] Storybook documentation

---

## 🤝 Contribution

Pour contribuer à ce design system :

1. Suivez les conventions de nommage KLASSCI
2. Documentez tous les nouveaux composants
3. Testez sur mobile et desktop
4. Respectez l'accessibilité
5. Maintenez la cohérence visuelle

---

*Guide créé pour la plateforme KLASSCI Moodle BTP - Version 1.0*