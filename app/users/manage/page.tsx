'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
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
  UserX
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  useDisclosure
} from '@nextui-org/react'

export default function ManageUsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])
  const {isOpen, onOpen, onOpenChange} = useDisclosure()
  const {isOpen: isViewOpen, onOpen: onViewOpen, onOpenChange: onViewOpenChange} = useDisclosure()
  const {isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange} = useDisclosure()
  const {isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange} = useDisclosure()
  
  const [newUser, setNewUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'student',
    department: ''
  })
  
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [editUser, setEditUser] = useState<any>(null)

  // Mock data
  const users = [
    {
      id: 1,
      firstName: 'Pierre',
      lastName: 'Martin',
      email: 'pierre.martin@esbtp.fr',
      phone: '+33 6 12 34 56 78',
      role: 'student',
      department: 'Gros Œuvre',
      status: 'active',
      lastLogin: '2024-01-15 14:30',
      joinDate: '2023-09-01'
    },
    {
      id: 2,
      firstName: 'Marie',
      lastName: 'Dubois',
      email: 'marie.dubois@esbtp.fr',
      phone: '+33 6 23 45 67 89',
      role: 'teacher',
      department: 'Second Œuvre',
      status: 'active',
      lastLogin: '2024-01-15 16:45',
      joinDate: '2022-03-15'
    },
    {
      id: 3,
      firstName: 'Jean',
      lastName: 'Leroy',
      email: 'jean.leroy@esbtp.fr',
      phone: '+33 6 34 56 78 90',
      role: 'student',
      department: 'Génie Civil',
      status: 'inactive',
      lastLogin: '2024-01-10 09:15',
      joinDate: '2023-11-20'
    },
    {
      id: 4,
      firstName: 'Sophie',
      lastName: 'Bernard',
      email: 'sophie.bernard@esbtp.fr',
      phone: '+33 6 45 67 89 01',
      role: 'admin',
      department: 'Administration',
      status: 'active',
      lastLogin: '2024-01-15 18:20',
      joinDate: '2021-06-10'
    }
  ]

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
    const matchesSearch = user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/admin" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={50}
                  height={50}
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-700">Gestion des Utilisateurs</h1>
                <p className="text-sm font-semibold text-gray-600">Gérer les comptes utilisateurs</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Actions Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''}
                </h2>
                <p className="text-sm text-gray-600">Total dans la base de données</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button
                onPress={onOpen}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
              >
                <Plus className="w-4 h-4" />
                <span>Nouvel utilisateur</span>
              </Button>
              
              <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-lg font-semibold">
                <Download className="w-4 h-4" />
                <span>Exporter</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-lg font-semibold">
                <Upload className="w-4 h-4" />
                <span>Importer</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Rechercher par nom, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                startContent={<Search className="text-gray-400 w-5 h-5" />}
                variant="bordered"
                className="w-full"
                classNames={{
                  input: "pl-2",
                  inputWrapper: "rounded-2xl border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white"
                }}
              />
            </div>
            
            {/* Role Filter */}
            <div className="lg:w-64">
              <Select
                selectedKeys={[selectedRole]}
                onSelectionChange={(keys) => {
                  const selectedKey = Array.from(keys)[0] as string
                  setSelectedRole(selectedKey)
                }}
                variant="bordered"
                placeholder="Filtrer par rôle"
                classNames={{
                  trigger: "rounded-2xl border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white"
                }}
              >
                <SelectItem key="all" value="all">Tous les rôles</SelectItem>
                <SelectItem key="student" value="student">Étudiants</SelectItem>
                <SelectItem key="teacher" value="teacher">Enseignants</SelectItem>
                <SelectItem key="admin" value="admin">Administrateurs</SelectItem>
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 overflow-hidden"
        >
          {/* Table Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <input
                  type="checkbox"
                  checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                />
                <span className="text-sm font-semibold text-gray-700">
                  {selectedUsers.length > 0 && `${selectedUsers.length} sélectionné${selectedUsers.length > 1 ? 's' : ''}`}
                </span>
              </div>
              
              {selectedUsers.length > 0 && (
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl hover:bg-green-100 transition-all duration-300">
                    <UserCheck className="w-4 h-4" />
                    <span>Activer</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-red-50 text-red-700 px-4 py-2 rounded-xl hover:bg-red-100 transition-all duration-300">
                    <UserX className="w-4 h-4" />
                    <span>Désactiver</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Utilisateur</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Rôle</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Statut</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Dernière connexion</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => {
                  const RoleIcon = getRoleIcon(user.role)
                  return (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <input
                            type="checkbox"
                            checked={selectedUsers.includes(user.id)}
                            onChange={() => handleSelectUser(user.id)}
                            className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                          />
                          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-sm">
                              {user.firstName[0]}{user.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{user.firstName} {user.lastName}</p>
                            <p className="text-sm text-gray-600">{user.department}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="text-sm font-medium text-gray-900 flex items-center">
                            <Mail className="w-4 h-4 mr-2 text-gray-400" />
                            {user.email}
                          </p>
                          <p className="text-sm text-gray-600 flex items-center mt-1">
                            <Phone className="w-4 h-4 mr-2 text-gray-400" />
                            {user.phone}
                          </p>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <RoleIcon className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{getRoleLabel(user.role)}</span>
                        </div>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          user.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {user.status === 'active' ? 'Actif' : 'Inactif'}
                        </span>
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {user.lastLogin}
                      </td>
                      
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            onPress={() => {
                              setSelectedUser(user)
                              onViewOpen()
                            }}
                            className="text-gray-400 hover:text-green-600 hover:bg-green-50"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            onPress={() => {
                              setEditUser({...user})
                              onEditOpen()
                            }}
                            className="text-gray-400 hover:text-green-600 hover:bg-green-50"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="light"
                            onPress={() => {
                              setSelectedUser(user)
                              onDeleteOpen()
                            }}
                            className="text-gray-400 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">
                Affichage de <span className="font-semibold">1</span> à <span className="font-semibold">{filteredUsers.length}</span> sur <span className="font-semibold">{users.length}</span> résultats
              </p>
              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  Précédent
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-300">
                  1
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300">
                  Suivant
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal for creating new user */}
      <Modal 
        isOpen={isOpen} 
        onOpenChange={onOpenChange}
        placement="top-center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Créer un nouvel utilisateur
              </ModalHeader>
              <ModalBody>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    autoFocus
                    label="Prénom"
                    placeholder="Entrez le prénom"
                    variant="bordered"
                    value={newUser.firstName}
                    onChange={(e) => setNewUser({...newUser, firstName: e.target.value})}
                  />
                  <Input
                    label="Nom"
                    placeholder="Entrez le nom"
                    variant="bordered"
                    value={newUser.lastName}
                    onChange={(e) => setNewUser({...newUser, lastName: e.target.value})}
                  />
                  <Input
                    label="Email"
                    placeholder="email@exemple.com"
                    type="email"
                    variant="bordered"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    className="md:col-span-2"
                  />
                  <Input
                    label="Téléphone"
                    placeholder="+33 6 12 34 56 78"
                    type="tel"
                    variant="bordered"
                    value={newUser.phone}
                    onChange={(e) => setNewUser({...newUser, phone: e.target.value})}
                  />
                  <Select
                    label="Rôle"
                    placeholder="Sélectionnez un rôle"
                    variant="bordered"
                    selectedKeys={[newUser.role]}
                    onSelectionChange={(keys) => {
                      const selectedKey = Array.from(keys)[0] as string
                      setNewUser({...newUser, role: selectedKey})
                    }}
                  >
                    <SelectItem key="student" value="student">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Étudiant
                      </div>
                    </SelectItem>
                    <SelectItem key="teacher" value="teacher">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Enseignant
                      </div>
                    </SelectItem>
                    <SelectItem key="admin" value="admin">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        Administrateur
                      </div>
                    </SelectItem>
                  </Select>
                  <Input
                    label="Département"
                    placeholder="Ex: Gros Œuvre, Second Œuvre..."
                    variant="bordered"
                    value={newUser.department}
                    onChange={(e) => setNewUser({...newUser, department: e.target.value})}
                    className="md:col-span-2"
                  />
                </div>
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="danger" 
                  variant="flat" 
                  onPress={onClose}
                >
                  Annuler
                </Button>
                <Button 
                  color="primary" 
                  onPress={() => {
                    // Here you would typically save the user
                    console.log('Creating user:', newUser)
                    // Reset form
                    setNewUser({
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      role: 'student',
                      department: ''
                    })
                    onClose()
                  }}
                  className="bg-green-600 text-white"
                >
                  Créer
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal for viewing user details */}
      <Modal 
        isOpen={isViewOpen} 
        onOpenChange={onViewOpenChange}
        placement="top-center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Détails de l'utilisateur
              </ModalHeader>
              <ModalBody>
                {selectedUser && (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                      <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-lg">
                          {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{selectedUser.firstName} {selectedUser.lastName}</h3>
                        <p className="text-gray-600">{getRoleLabel(selectedUser.role)}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="text-gray-900">{selectedUser.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Téléphone</label>
                        <p className="text-gray-900">{selectedUser.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Département</label>
                        <p className="text-gray-900">{selectedUser.department}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Statut</label>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          selectedUser.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {selectedUser.status === 'active' ? 'Actif' : 'Inactif'}
                        </span>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Date d'inscription</label>
                        <p className="text-gray-900">{selectedUser.joinDate}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Dernière connexion</label>
                        <p className="text-gray-900">{selectedUser.lastLogin}</p>
                      </div>
                    </div>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="primary" 
                  onPress={onClose}
                  className="bg-green-600 text-white"
                >
                  Fermer
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal for editing user */}
      <Modal 
        isOpen={isEditOpen} 
        onOpenChange={onEditOpenChange}
        placement="top-center"
        size="2xl"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Modifier l'utilisateur
              </ModalHeader>
              <ModalBody>
                {editUser && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Prénom"
                      placeholder="Entrez le prénom"
                      variant="bordered"
                      value={editUser.firstName}
                      onChange={(e) => setEditUser({...editUser, firstName: e.target.value})}
                    />
                    <Input
                      label="Nom"
                      placeholder="Entrez le nom"
                      variant="bordered"
                      value={editUser.lastName}
                      onChange={(e) => setEditUser({...editUser, lastName: e.target.value})}
                    />
                    <Input
                      label="Email"
                      placeholder="email@exemple.com"
                      type="email"
                      variant="bordered"
                      value={editUser.email}
                      onChange={(e) => setEditUser({...editUser, email: e.target.value})}
                      className="md:col-span-2"
                    />
                    <Input
                      label="Téléphone"
                      placeholder="+33 6 12 34 56 78"
                      type="tel"
                      variant="bordered"
                      value={editUser.phone}
                      onChange={(e) => setEditUser({...editUser, phone: e.target.value})}
                    />
                    <Select
                      label="Rôle"
                      placeholder="Sélectionnez un rôle"
                      variant="bordered"
                      selectedKeys={[editUser.role]}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string
                        setEditUser({...editUser, role: selectedKey})
                      }}
                    >
                      <SelectItem key="student" value="student">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          Étudiant
                        </div>
                      </SelectItem>
                      <SelectItem key="teacher" value="teacher">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" />
                          Enseignant
                        </div>
                      </SelectItem>
                      <SelectItem key="admin" value="admin">
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4" />
                          Administrateur
                        </div>
                      </SelectItem>
                    </Select>
                    <Input
                      label="Département"
                      placeholder="Ex: Gros Œuvre, Second Œuvre..."
                      variant="bordered"
                      value={editUser.department}
                      onChange={(e) => setEditUser({...editUser, department: e.target.value})}
                      className="md:col-span-2"
                    />
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="danger" 
                  variant="flat" 
                  onPress={onClose}
                >
                  Annuler
                </Button>
                <Button 
                  color="primary" 
                  onPress={() => {
                    // Here you would typically update the user
                    console.log('Updating user:', editUser)
                    onClose()
                  }}
                  className="bg-green-600 text-white"
                >
                  Sauvegarder
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal for deleting user */}
      <Modal 
        isOpen={isDeleteOpen} 
        onOpenChange={onDeleteOpenChange}
        placement="top-center"
        size="md"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Confirmer la suppression
              </ModalHeader>
              <ModalBody>
                {selectedUser && (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trash2 className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Supprimer l'utilisateur ?
                    </h3>
                    <p className="text-gray-600 mb-4">
                      Êtes-vous sûr de vouloir supprimer <strong>{selectedUser.firstName} {selectedUser.lastName}</strong> ?
                      Cette action est irréversible.
                    </p>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="default" 
                  variant="flat" 
                  onPress={onClose}
                >
                  Annuler
                </Button>
                <Button 
                  color="danger" 
                  onPress={() => {
                    // Here you would typically delete the user
                    console.log('Deleting user:', selectedUser)
                    onClose()
                  }}
                >
                  Supprimer
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}