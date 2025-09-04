# 🔐 Utilitaires de Génération de Mots de Passe - KLASSCI

## Vue d'ensemble

Les utilitaires de génération de mots de passe de KLASSCI offrent des fonctions sécurisées et standardisées pour créer des mots de passe temporaires et permanents dans la plateforme.

## 📦 Fonctions Disponibles

### `generateDefaultPassword()`

Génère un mot de passe par défaut dans le format standardisé KLASSCI pour les nouveaux utilisateurs.

```typescript
import { generateDefaultPassword } from '@/lib/utils/password'

const temporaryPassword = generateDefaultPassword()
console.log(temporaryPassword) // "Bonjour@2025"
```

**Caractéristiques :**
- Format fixe : `Bonjour@{année_courante}`
- Mise à jour automatique avec l'année courante
- Mot de passe temporaire destiné à la première connexion
- Compatible avec les exigences de sécurité de base

**Utilisation recommandée :**
- Création de nouveaux comptes utilisateur
- Réinitialisation de mots de passe par les administrateurs
- Comptes temporaires et invités

### `generateRandomPassword(length?: number)`

Génère un mot de passe aléatoire sécurisé avec une longueur personnalisable.

```typescript
import { generateRandomPassword } from '@/lib/utils/password'

// Mot de passe de 12 caractères (par défaut)
const password12 = generateRandomPassword()
console.log(password12) // "aB3$kL9*nP2&"

// Mot de passe de 16 caractères
const password16 = generateRandomPassword(16)
console.log(password16) // "mN8#qR5^tY2@wE9!"
```

**Paramètres :**
- `length` (optionnel) : Longueur du mot de passe (défaut : 12)

**Caractéristiques :**
- Utilise un jeu de caractères sécurisé : lettres, chiffres, symboles
- Génération cryptographiquement aléatoire
- Longueur personnalisable (minimum recommandé : 8 caractères)

**Utilisation recommandée :**
- Mots de passe permanents générés par l'utilisateur
- Tokens d'API ou clés secrètes
- Mots de passe de comptes de service

## 🎯 Utilisation Pratique

### Création d'Utilisateur avec Mot de Passe Automatique

```typescript
import { generateDefaultPassword } from '@/lib/utils/password'
import { useState } from 'react'

const CreateUserModal = () => {
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student',
    password: generateDefaultPassword() // Auto-génération
  })

  const regeneratePassword = () => {
    setNewUser(prev => ({
      ...prev,
      password: generateDefaultPassword()
    }))
  }

  return (
    <div>
      <input 
        type="text"
        value={newUser.password}
        disabled
        placeholder="Mot de passe généré automatiquement"
      />
      <button onClick={regeneratePassword}>
        Régénérer
      </button>
    </div>
  )
}
```

### Formulaire de Réinitialisation de Mot de Passe

```typescript
import { generateRandomPassword, generateDefaultPassword } from '@/lib/utils/password'

const ResetPasswordForm = () => {
  const resetToDefault = () => {
    const newPassword = generateDefaultPassword()
    // Envoyer par email à l'utilisateur
    sendPasswordByEmail(user.email, newPassword)
  }

  const generateSecurePassword = () => {
    const newPassword = generateRandomPassword(16)
    // Afficher à l'administrateur pour communication manuelle
    showPasswordToAdmin(newPassword)
  }

  return (
    <div>
      <button onClick={resetToDefault}>
        Réinitialiser avec mot de passe par défaut
      </button>
      <button onClick={generateSecurePassword}>
        Générer un mot de passe sécurisé
      </button>
    </div>
  )
}
```

### Validation et Notification

```typescript
import { generateDefaultPassword } from '@/lib/utils/password'

const createUserWithNotification = async (userData: UserData) => {
  const temporaryPassword = generateDefaultPassword()
  
  try {
    // Créer l'utilisateur
    const user = await createUser({
      ...userData,
      password: temporaryPassword,
      mustChangePassword: true // Forcer le changement à la première connexion
    })

    // Notifier l'utilisateur
    await sendWelcomeEmail(user.email, {
      temporaryPassword,
      loginUrl: `${process.env.NEXT_PUBLIC_APP_URL}/auth/login`,
      message: `Votre mot de passe temporaire est : ${temporaryPassword}. Vous devrez le changer lors de votre première connexion.`
    })

    return { success: true, user }
  } catch (error) {
    console.error('Erreur lors de la création de l'utilisateur:', error)
    return { success: false, error }
  }
}
```

## 🔒 Sécurité et Bonnes Pratiques

### Recommandations d'Usage

1. **Mots de passe temporaires** : Utilisez `generateDefaultPassword()` uniquement pour les comptes nouvellement créés
2. **Changement obligatoire** : Forcez le changement du mot de passe par défaut à la première connexion
3. **Communication sécurisée** : Ne transmettez jamais les mots de passe en clair dans les logs
4. **Expiration** : Configurez une expiration pour les mots de passe temporaires

### Exemple de Configuration Sécurisée

```typescript
const createSecureUser = async (userData: UserData) => {
  const temporaryPassword = generateDefaultPassword()
  
  const user = await createUser({
    ...userData,
    password: await hashPassword(temporaryPassword), // Toujours hasher
    passwordExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24h d'expiration
    mustChangePassword: true,
    accountStatus: 'pending_activation'
  })

  // Audit log (sans le mot de passe)
  logger.info('Nouvel utilisateur créé', {
    userId: user.id,
    email: user.email,
    createdBy: 'admin',
    hasTemporaryPassword: true
  })

  return user
}
```

## 📊 Intégration avec les Composants UI

### Utilisation avec LiquidGlassInput

```typescript
import { LiquidGlassInput, LiquidGlassButton } from '@/components/ui'
import { generateDefaultPassword } from '@/lib/utils/password'
import { Shield, RefreshCw } from 'lucide-react'

const PasswordField = ({ value, onChange }) => {
  const handleRegenerate = () => {
    onChange(generateDefaultPassword())
  }

  return (
    <div className="space-y-2">
      <LiquidGlassInput
        label="Mot de passe temporaire"
        type="text"
        value={value}
        icon={<Shield className="w-4 h-4" />}
        disabled
        placeholder="Mot de passe généré automatiquement"
      />
      <div className="flex justify-between items-center text-sm">
        <span className="text-blue-200">Format : Bonjour@{new Date().getFullYear()}</span>
        <LiquidGlassButton 
          variant="ghost" 
          size="sm" 
          onClick={handleRegenerate}
        >
          <RefreshCw className="w-4 h-4 mr-1" />
          Régénérer
        </LiquidGlassButton>
      </div>
    </div>
  )
}
```

## 🧪 Tests

### Tests Unitaires

```typescript
import { generateDefaultPassword, generateRandomPassword } from '@/lib/utils/password'

describe('Password Utils', () => {
  test('generateDefaultPassword returns correct format', () => {
    const password = generateDefaultPassword()
    const currentYear = new Date().getFullYear()
    expect(password).toBe(`Bonjour@${currentYear}`)
  })

  test('generateRandomPassword returns string of correct length', () => {
    const password = generateRandomPassword(16)
    expect(password).toHaveLength(16)
  })

  test('generateRandomPassword contains mixed characters', () => {
    const password = generateRandomPassword(50)
    expect(password).toMatch(/[a-z]/) // lowercase
    expect(password).toMatch(/[A-Z]/) // uppercase  
    expect(password).toMatch(/[0-9]/) // numbers
    expect(password).toMatch(/[!@#$%^&*]/) // symbols
  })
})
```

## 📝 Configuration et Personnalisation

### Variables d'Environnement

```env
# .env.local
NEXT_PUBLIC_DEFAULT_PASSWORD_PREFIX=Bonjour
NEXT_PUBLIC_PASSWORD_MIN_LENGTH=12
NEXT_PUBLIC_PASSWORD_EXPIRY_HOURS=24
```

### Configuration Avancée

```typescript
// lib/config/password.ts
export const passwordConfig = {
  defaultPrefix: process.env.NEXT_PUBLIC_DEFAULT_PASSWORD_PREFIX || 'Bonjour',
  minLength: parseInt(process.env.NEXT_PUBLIC_PASSWORD_MIN_LENGTH || '12'),
  expiryHours: parseInt(process.env.NEXT_PUBLIC_PASSWORD_EXPIRY_HOURS || '24'),
  charset: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*"
}

export const generateCustomDefaultPassword = (prefix?: string): string => {
  const currentYear = new Date().getFullYear()
  return `${prefix || passwordConfig.defaultPrefix}@${currentYear}`
}
```

## 🚀 Évolutions Futures

### Fonctionnalités Prévues

- [ ] Génération de phrases de passe (passphrase)
- [ ] Intégration avec des services de validation de mot de passe
- [ ] Génération basée sur des politiques de sécurité personnalisées
- [ ] Support multilingue pour les préfixes de mots de passe
- [ ] Intégration avec des gestionnaires de mots de passe externes

---

**🔐 Password Utils - Sécurité et Simplicité pour KLASSCI Moodle**  
*Génération sécurisée et standardisée des mots de passe*