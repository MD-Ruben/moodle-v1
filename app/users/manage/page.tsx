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
  MoreVertical,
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

export default function ManageUsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRole, setSelectedRole] = useState('all')
  const [selectedUsers, setSelectedUsers] = useState<number[]>([])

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
              <Link
                href="/users/create"
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl font-semibold"
              >
                <Plus className="w-4 h-4" />
                <span>Nouvel utilisateur</span>
              </Link>
              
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
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white"
                />
              </div>
            </div>
            
            {/* Role Filter */}
            <div className="lg:w-64">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white"
              >
                <option value="all">Tous les rôles</option>
                <option value="student">Étudiants</option>
                <option value="teacher">Enseignants</option>
                <option value="admin">Administrateurs</option>
              </select>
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
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-all duration-300">
                            <MoreVertical className="w-4 h-4" />
                          </button>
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
    </div>
  )
}