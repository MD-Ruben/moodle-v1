'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { generateDefaultPassword } from '@/lib/utils/password'
import { 
  ArrowLeft,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  Eye,
  Users,
  Mail,
  Phone,
  Shield,
  GraduationCap,
  BookOpen,
  Download,
  Upload,
  UserCheck,
  UserX,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  DashboardNavbar
} from '@/components/dashboard'
import {
  KlassciCard,
  KlassciModal,
  KlassciInputField,
  KlassciSelectField,
  KlassciButton
} from '@/components/ui'

export default function ManageUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'student',
    department: '',
    password: generateDefaultPassword()
  })
  
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [editUser, setEditUser] = useState<any>(null)

  // Chargement des utilisateurs depuis l'API
  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true)
      try {
        console.log('Chargement des utilisateurs depuis l\'API...')
        const response = await fetch('/api/users/manage')
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        
        const data = await response.json()
        console.log('Utilisateurs chargés:', data)
        setUsers(data)
      } catch (error) {
        console.error('Erreur lors du chargement des utilisateurs:', error)
        setUsers([])
      } finally {
        setIsLoading(false)
      }
    }
    
    loadUsers()
  }, [])

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'student': return GraduationCap
      case 'teacher': return BookOpen
      case 'admin': return Shield
      default: return Users
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'student': return 'Étudiant'
      case 'teacher': return 'Enseignant'
      case 'admin': return 'Administrateur'
      default: return role
    }
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  const handleSelectUser = (userId: number) => {
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  const handleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id))
    }
  }

  return (
    <div className="klassci-dashboard">
      <DashboardNavbar
        user={{
          name: "Administrateur KLASSCI",
          role: "Admin",
          initials: "AK"
        }}
        title="KLASSCI Moodle"
        subtitle="Gestion des Utilisateurs"
        searchPlaceholder="Rechercher un utilisateur..."
        showSearch={true}
        showNotifications={true}
        notificationCount={2}
      />

      <div className="container mx-auto px-6 py-8">
        {/* Header KLASSCI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="klassci-header mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <Link href="/dashboard/admin">
                  <KlassciButton
                    variant="secondary"
                    size="sm"
                    startContent={<ArrowLeft className="w-4 h-4" />}
                  >
                    Retour
                  </KlassciButton>
                </Link>
              </div>
              <h1 className="text-4xl font-black text-gray-900 mb-2 flex items-center gap-3">
                <Users className="w-8 h-8 text-[#0453cb]" />
                Gestion des Utilisateurs
              </h1>
              <p className="text-lg text-gray-600 font-medium">
                {isLoading ? 'Chargement...' : `${filteredUsers.length} utilisateur${filteredUsers.length > 1 ? 's' : ''} trouvé${filteredUsers.length > 1 ? 's' : ''}`}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 lg:flex-shrink-0">
              <KlassciButton
                variant="primary"
                startContent={<Plus className="w-4 h-4" />}
                onPress={() => setIsCreateOpen(true)}
              >
                Nouvel utilisateur
              </KlassciButton>
              
              <KlassciButton
                variant="secondary"
                startContent={<Download className="w-4 h-4" />}
              >
                Exporter
              </KlassciButton>
              
              <KlassciButton
                variant="secondary"
                startContent={<Upload className="w-4 h-4" />}
              >
                Importer
              </KlassciButton>
            </div>
          </div>
        </motion.div>

        {/* Filtres et Recherche KLASSCI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <KlassciCard
            title="Recherche et Filtres"
            icon={<Search className="w-5 h-5" />}
            animate={true}
            delay={0.1}
          >
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <KlassciInputField
                  name="search"
                  label="Rechercher"
                  type="text"
                  placeholder="Rechercher par nom, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  startContent={<Search className="w-4 h-4" />}
                />
              </div>
              
              {/* Role Filter */}
              <div className="lg:w-64">
                <KlassciSelectField
                  name="role"
                  label="Filtrer par rôle"
                  placeholder="Tous les rôles"
                  value={selectedRole}
                  onChange={(value) => setSelectedRole(value)}
                  options={[
                    { key: 'all', label: 'Tous les rôles' },
                    { key: 'student', label: 'Étudiants' },
                    { key: 'teacher', label: 'Enseignants' },
                    { key: 'admin', label: 'Administrateurs' }
                  ]}
                />
              </div>
            </div>
          </KlassciCard>
        </motion.div>

        {/* Liste des Utilisateurs KLASSCI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <KlassciCard
            title={`Liste des Utilisateurs (${filteredUsers.length})`}
            icon={<Users className="w-5 h-5" />}
            headerAction={
              selectedUsers.length > 0 ? (
                <div className="flex items-center space-x-2">
                  <KlassciButton
                    variant="success"
                    size="sm"
                    startContent={<UserCheck className="w-4 h-4" />}
                  >
                    Activer ({selectedUsers.length})
                  </KlassciButton>
                  <KlassciButton
                    variant="danger"
                    size="sm"
                    startContent={<UserX className="w-4 h-4" />}
                  >
                    Désactiver
                  </KlassciButton>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-[#0453cb] border-gray-300 rounded focus:ring-[#0453cb]"
                  />
                  <span className="text-sm text-gray-600">Sélectionner tout</span>
                </div>
              )
            }
            animate={true}
            delay={0.2}
          >
            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center px-4 py-2 font-semibold leading-6 text-sm shadow rounded-md text-[#0453cb] bg-[#0453cb]/10 transition ease-in-out duration-150">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#0453cb]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Chargement des utilisateurs...
                </div>
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun utilisateur trouvé</h3>
                <p className="text-gray-600 mb-6">
                  {users.length === 0 
                    ? "Aucun utilisateur n'est encore enregistré dans le système."
                    : "Aucun utilisateur ne correspond à vos critères de recherche."
                  }
                </p>
                <KlassciButton
                  variant="primary"
                  startContent={<Plus className="w-4 h-4" />}
                  onPress={() => setIsCreateOpen(true)}
                >
                  Créer le premier utilisateur
                </KlassciButton>
              </div>
            ) : (

              <div className="space-y-4">
                {filteredUsers.map((user, index) => {
                  const RoleIcon = getRoleIcon(user.role)
                  const initials = user.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2) : '??'
                  
                  return (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="klassci-card bg-gray-50/50 hover:bg-white transition-all duration-300 border-l-4 border-l-[#0453cb]"
                    >
                      <div className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <input
                              type="checkbox"
                              checked={selectedUsers.includes(user.id)}
                              onChange={() => handleSelectUser(user.id)}
                              className="w-5 h-5 text-[#0453cb] border-gray-300 rounded focus:ring-[#0453cb]"
                            />
                            <div className="w-12 h-12 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-xl flex items-center justify-center shadow-lg">
                              <span className="text-white font-bold text-sm">
                                {initials}
                              </span>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{user.name || 'Nom non défini'}</h4>
                              <div className="flex items-center space-x-4 text-sm text-gray-600">
                                <div className="flex items-center">
                                  <Mail className="w-4 h-4 mr-1" />
                                  {user.email || 'Email non défini'}
                                </div>
                                {user.phone && (
                                  <div className="flex items-center">
                                    <Phone className="w-4 h-4 mr-1" />
                                    {user.phone}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-[#0453cb]/10 rounded-lg flex items-center justify-center">
                                <RoleIcon className="w-4 h-4 text-[#0453cb]" />
                              </div>
                              <span className="text-sm font-medium text-gray-900">{getRoleLabel(user.role)}</span>
                            </div>
                            
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                              user.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {user.status === 'active' ? 'Actif' : 'Inactif'}
                            </span>
                            
                            <div className="flex items-center space-x-2">
                              <KlassciButton
                                variant="ghost"
                                size="sm"
                                startContent={<Eye className="w-4 h-4" />}
                                onPress={() => {
                                  setSelectedUser(user)
                                  setIsViewOpen(true)
                                }}
                              />
                              <KlassciButton
                                variant="ghost"
                                size="sm"
                                startContent={<Edit className="w-4 h-4" />}
                                onPress={() => {
                                  setEditUser({...user})
                                  setIsEditOpen(true)
                                }}
                              />
                              <KlassciButton
                                variant="danger"
                                size="sm"
                                startContent={<Trash2 className="w-4 h-4" />}
                                onPress={() => {
                                  setSelectedUser(user)
                                  setIsDeleteOpen(true)
                                }}
                              />
                            </div>
                          </div>
                        </div>
                        
                        {user.department && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex items-center justify-between text-sm">
                              <div>
                                <span className="font-medium text-gray-700">Département:</span>
                                <span className="ml-2 text-gray-900">{user.department}</span>
                              </div>
                              {user.last_login && (
                                <div>
                                  <span className="font-medium text-gray-700">Dernière connexion:</span>
                                  <span className="ml-2 text-gray-900">{user.last_login}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </KlassciCard>
        </motion.div>
      </div>

      {/* Modal KLASSCI - Créer Utilisateur */}
      <KlassciModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Nouvel Utilisateur KLASSCI"
        subtitle="Créer un nouveau compte utilisateur"
        variant="form"
        size="lg"
        icon={<Plus className="w-5 h-5" />}
        actions={[
          {
            label: "Annuler",
            variant: "secondary",
            onClick: () => setIsCreateOpen(false)
          },
          {
            label: "Créer l'utilisateur",
            variant: "primary",
            onClick: async () => {
              try {
                console.log('Creating user:', newUser)
                const response = await fetch('/api/users/manage', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(newUser)
                })
                
                if (response.ok) {
                  const createdUser = await response.json()
                  setUsers([...users, createdUser])
                  console.log('Utilisateur créé avec succès:', createdUser)
                } else {
                  throw new Error(`HTTP ${response.status}: ${response.statusText}`)
                }
                
                setNewUser({
                  name: '',
                  email: '',
                  phone: '',
                  role: 'student',
                  department: '',
                  password: generateDefaultPassword()
                })
                setIsCreateOpen(false)
              } catch (error) {
                console.error('Erreur lors de la création:', error)
              }
            }
          }
        ]}
      >
        <div className="space-y-4">
          <KlassciInputField
            name="name"
            label="Nom complet"
            type="text"
            placeholder="Entrez le nom complet"
            value={newUser.name}
            onChange={(e) => setNewUser({...newUser, name: e.target.value})}
            startContent={<Users className="w-4 h-4" />}
            required
          />
          <KlassciInputField
            name="email"
            label="Adresse email"
            type="email"
            placeholder="email@klassci.com"
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
            startContent={<Mail className="w-4 h-4" />}
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <KlassciInputField
              name="phone"
              label="Téléphone"
              type="tel"
              placeholder="+33 6 12 34 56 78"
              value={newUser.phone}
              onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
              startContent={<Phone className="w-4 h-4" />}
            />
            <KlassciSelectField
              name="role"
              label="Rôle utilisateur"
              placeholder="Sélectionnez un rôle"
              value={newUser.role}
              onChange={(value) => setNewUser({...newUser, role: value})}
              options={[
                { key: 'student', label: 'Étudiant' },
                { key: 'teacher', label: 'Enseignant' },
                { key: 'admin', label: 'Administrateur' }
              ]}
              required
            />
          </div>
          <KlassciInputField
            name="department"
            label="Département / Spécialité"
            type="text"
            placeholder="Ex: Gros Œuvre, Second Œuvre, Génie Civil..."
            value={newUser.department}
            onChange={(e) => setNewUser({...newUser, department: e.target.value})}
            startContent={<BookOpen className="w-4 h-4" />}
          />
          <div className="space-y-2">
            <KlassciInputField
              name="password"
              label="Mot de passe temporaire"
              type="text"
              placeholder="Mot de passe généré automatiquement"
              value={newUser.password}
              onChange={(e) => setNewUser({...newUser, password: e.target.value})}
              startContent={<Shield className="w-4 h-4" />}
              disabled
              description="Ce mot de passe sera communiqué à l'utilisateur pour sa première connexion"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Mot de passe généré : {newUser.password}</span>
              <button
                type="button"
                onClick={() => setNewUser({...newUser, password: generateDefaultPassword()})}
                className="text-primary-600 hover:text-primary-800 font-medium"
              >
                Régénérer
              </button>
            </div>
          </div>
        </div>
      </KlassciModal>

      {/* Modal KLASSCI - Détails Utilisateur */}
      <KlassciModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        title="Détails Utilisateur KLASSCI"
        subtitle={selectedUser ? selectedUser.name : ''}
        variant="info"
        size="lg"
        icon={<Eye className="w-5 h-5" />}
        actions={[
          {
            label: "Modifier",
            variant: "secondary",
            onClick: () => {
              setEditUser({...selectedUser})
              setIsViewOpen(false)
              setIsEditOpen(true)
            }
          },
          {
            label: "Fermer",
            variant: "primary",
            onClick: () => setIsViewOpen(false)
          }
        ]}
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 p-6 bg-gradient-to-r from-[#0453cb]/10 to-[#1b64d4]/10 rounded-xl">
              <div className="w-16 h-16 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">
                  {selectedUser.name ? selectedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2) : '??'}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900">{selectedUser.name || 'Nom non défini'}</h3>
                <p className="text-[#0453cb] font-semibold">{getRoleLabel(selectedUser.role)}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Email</label>
                <p className="text-gray-900 font-medium">{selectedUser.email || 'Email non défini'}</p>
              </div>
              {selectedUser.phone && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Téléphone</label>
                  <p className="text-gray-900 font-medium">{selectedUser.phone}</p>
                </div>
              )}
              {selectedUser.department && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Département</label>
                  <p className="text-gray-900 font-medium">{selectedUser.department}</p>
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Statut</label>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                  selectedUser.status === 'active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {selectedUser.status === 'active' ? 'Actif' : 'Inactif'}
                </span>
              </div>
              {selectedUser.created_at && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Inscription</label>
                  <p className="text-gray-900 font-medium">{selectedUser.created_at}</p>
                </div>
              )}
              {selectedUser.last_login && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Dernière connexion</label>
                  <p className="text-gray-900 font-medium">{selectedUser.last_login}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </KlassciModal>

      {/* Modal KLASSCI - Modifier Utilisateur */}
      <KlassciModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title="Modifier Utilisateur KLASSCI"
        subtitle={editUser ? editUser.name : ''}
        variant="form"
        size="lg"
        icon={<Edit className="w-5 h-5" />}
        actions={[
          {
            label: "Annuler",
            variant: "secondary",
            onClick: () => setIsEditOpen(false)
          },
          {
            label: "Sauvegarder les modifications",
            variant: "primary",
            onClick: async () => {
              try {
                console.log('Updating user:', editUser)
                const response = await fetch('/api/users/manage', {
                  method: 'PUT',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(editUser)
                })
                
                if (response.ok) {
                  const updatedUser = await response.json()
                  setUsers(users.map(u => u.id === editUser.id ? updatedUser : u))
                  console.log('Utilisateur mis à jour avec succès:', updatedUser)
                } else {
                  throw new Error(`HTTP ${response.status}: ${response.statusText}`)
                }
                
                setIsEditOpen(false)
              } catch (error) {
                console.error('Erreur lors de la mise à jour:', error)
              }
            }
          }
        ]}
      >
        {editUser && (
          <div className="space-y-4">
            <KlassciInputField
              name="name"
              label="Nom complet"
              type="text"
              placeholder="Entrez le nom complet"
              value={editUser.name || ''}
              onChange={(e) => setEditUser({...editUser, name: e.target.value})}
              startContent={<Users className="w-4 h-4" />}
              required
            />
            <KlassciInputField
              name="email"
              label="Adresse email"
              type="email"
              placeholder="email@klassci.com"
              value={editUser.email || ''}
              onChange={(e) => setEditUser({...editUser, email: e.target.value})}
              startContent={<Mail className="w-4 h-4" />}
              required
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <KlassciInputField
                name="phone"
                label="Téléphone"
                type="tel"
                placeholder="+33 6 12 34 56 78"
                value={editUser.phone || ''}
                onChange={(e) => setEditUser({...editUser, phone: e.target.value})}
                startContent={<Phone className="w-4 h-4" />}
              />
              <KlassciSelectField
                name="role"
                label="Rôle utilisateur"
                placeholder="Sélectionnez un rôle"
                value={editUser.role}
                onChange={(value) => setEditUser({...editUser, role: value})}
                options={[
                  { key: 'student', label: 'Étudiant' },
                  { key: 'teacher', label: 'Enseignant' },
                  { key: 'admin', label: 'Administrateur' }
                ]}
                required
              />
            </div>
            <KlassciInputField
              name="department"
              label="Département / Spécialité"
              type="text"
              placeholder="Ex: Gros Œuvre, Second Œuvre, Génie Civil..."
              value={editUser.department || ''}
              onChange={(e) => setEditUser({...editUser, department: e.target.value})}
              startContent={<BookOpen className="w-4 h-4" />}
            />
          </div>
        )}
      </KlassciModal>

      {/* Modal KLASSCI - Supprimer Utilisateur */}
      <KlassciModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        title="Confirmer la Suppression"
        subtitle={selectedUser ? `Supprimer ${selectedUser.name}` : ''}
        variant="warning"
        size="md"
        icon={<Trash2 className="w-5 h-5" />}
        actions={[
          {
            label: "Annuler",
            variant: "secondary",
            onClick: () => setIsDeleteOpen(false)
          },
          {
            label: "Supprimer définitivement",
            variant: "danger",
            onClick: async () => {
              try {
                console.log('Deleting user:', selectedUser)
                const response = await fetch(`/api/users/manage?id=${selectedUser.id}`, {
                  method: 'DELETE'
                })
                
                if (response.ok) {
                  setUsers(users.filter(u => u.id !== selectedUser.id))
                  console.log('Utilisateur supprimé avec succès')
                } else {
                  throw new Error(`HTTP ${response.status}: ${response.statusText}`)
                }
                
                setIsDeleteOpen(false)
              } catch (error) {
                console.error('Erreur lors de la suppression:', error)
              }
            }
          }
        ]}
      >
        {selectedUser && (
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-2">
              Supprimer cet utilisateur ?
            </h3>
            <p className="text-gray-600 mb-4">
              Êtes-vous sûr de vouloir supprimer <strong className="text-gray-900">{selectedUser.name}</strong> ?
              Cette action est <strong className="text-red-600">irréversible</strong> et supprimera toutes les données associées.
            </p>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
              <p className="text-sm text-red-700 font-medium">
                ⚠️ Attention: Toutes les données utilisateur, cours et activités seront définitivement perdus.
              </p>
            </div>
          </div>
        )}
      </KlassciModal>
    </div>
  )
}