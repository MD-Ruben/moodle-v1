'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Calendar,
  Star,
  Settings,
  UserPlus,
  FileText,
  MessageSquare,
  Award,
  TrendingUp,
  Bell,
  LogOut,
  ChevronRight,
  BarChart3,
  Shield,
  Database,
  Activity,
  Sparkles,
  User,
  Eye,
  Edit,
  Search,
  Filter,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  Zap,
  Globe,
  Wifi,
  Server,
  HardDrive,
  Monitor,
  Cpu,
  MemoryStick
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter
} from '@nextui-org/react'

export default function AdminDashboard() {
  const [showUserModal, setShowUserModal] = useState(false)
  const [showCourseModal, setShowCourseModal] = useState(false)
  
  const [quickStatsData, setQuickStatsData] = useState({
    active_users: 0,
    completed_courses: 0,
    monthly_revenue: 0,
    satisfaction_rate: 0
  })

  const [systemMetricsData, setSystemMetricsData] = useState({
    cpu_usage: 0,
    ram_usage: 0,
    storage_usage: 0,
    network_usage: 0
  })

  const [recentActivitiesData, setRecentActivitiesData] = useState([])
  const [recentUsersData, setRecentUsersData] = useState([])

  // Récupération des données
  useEffect(() => {
    // Stats principales
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        if (data.quick_stats) {
          setQuickStatsData(data.quick_stats)
        }
        if (data.system_metrics) {
          setSystemMetricsData(data.system_metrics)
        }
      })
      .catch(error => console.error('Erreur stats:', error))

    // Activités récentes
    fetch('/api/admin/recent-activities')
      .then(res => res.json())
      .then(data => setRecentActivitiesData(data || []))
      .catch(error => console.error('Erreur activités:', error))

    // Utilisateurs récents
    fetch('/api/admin/recent-users')
      .then(res => res.json())
      .then(data => setRecentUsersData(data || []))
      .catch(error => console.error('Erreur utilisateurs:', error))
  }, [])

  const adminData = {
    name: "Administrateur KLASSCI",
    role: "Super Administrateur",
    email: "admin@klassci.com",
    avatar: "/admin-avatar.png",
    lastLogin: "Aujourd'hui à 09:30"
  }

  // Données pour les cartes de statistiques
  const quickStats = quickStatsData ? [
    {
      title: "Utilisateurs Actifs",
      value: quickStatsData.active_users.toString(),
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "blue",
      bgGradient: "from-blue-500/10 to-cyan-500/10"
    },
    {
      title: "Cours Complétés",
      value: quickStatsData.completed_courses.toString(),
      change: "+8%",
      trend: "up", 
      icon: BookOpen,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Revenus Mensuels",
      value: `€${quickStatsData.monthly_revenue.toLocaleString()}`,
      change: "+15%",
      trend: "up",
      icon: TrendingUp,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Taux de Satisfaction",
      value: `${quickStatsData.satisfaction_rate}%`,
      change: "+3%",
      trend: "up",
      icon: Star,
      color: "rose",
      bgGradient: "from-rose-500/10 to-pink-500/10"
    }
  ] : []

  const systemMetrics = systemMetricsData ? [
    { label: "CPU", value: systemMetricsData.cpu_usage, color: systemMetricsData.cpu_usage > 80 ? "danger" : systemMetricsData.cpu_usage > 60 ? "warning" : "success", icon: Zap },
    { label: "RAM", value: systemMetricsData.ram_usage, color: systemMetricsData.ram_usage > 80 ? "danger" : systemMetricsData.ram_usage > 60 ? "warning" : "success", icon: HardDrive },
    { label: "Stockage", value: systemMetricsData.storage_usage, color: systemMetricsData.storage_usage > 80 ? "danger" : systemMetricsData.storage_usage > 60 ? "warning" : "success", icon: Server },
    { label: "Réseau", value: systemMetricsData.network_usage, color: systemMetricsData.network_usage > 80 ? "danger" : systemMetricsData.network_usage > 60 ? "warning" : "success", icon: Wifi }
  ] : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
      {/* Header moderne COMPLET */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  KLASSCI Moodle
                </h1>
                <p className="text-sm text-gray-500">Plateforme d'apprentissage moderne</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <nav className="flex space-x-6">
                <Link href="/dashboard/admin" className="px-3 py-2 rounded-lg text-sm font-medium bg-blue-100 text-blue-700">
                  Dashboard
                </Link>
                <Link href="/courses" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100">
                  Cours
                </Link>
                <Link href="/users/manage" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100">
                  Utilisateurs
                </Link>
                <Link href="/statistics/admin" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100">
                  Statistiques
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                <Image
                  src="/admin-avatar.png"
                  alt={adminData.name}
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-blue-500/20"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${adminData.name}&background=0453cb&color=fff`
                  }}
                />
                <div className="hidden lg:block">
                  <p className="text-sm font-medium text-gray-700">{adminData.name}</p>
                  <p className="text-xs text-gray-500">{adminData.role}</p>
                </div>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Section d'accueil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                Bonjour {adminData.name.split(' ')[1]} ! 
              </h2>
              <p className="text-gray-600">
                Voici un aperçu de votre plateforme aujourd'hui
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowUserModal(true)}
                className="btn-klassci primary"
              >
                <UserPlus className="w-4 h-4" />
                Nouvel utilisateur
              </button>
              <button 
                onClick={() => setShowCourseModal(true)}
                className="btn-klassci success"
              >
                <BookOpen className="w-4 h-4" />
                Nouveau cours
              </button>
              <button className="btn-klassci secondary">
                <Database className="w-4 h-4" />
                Sauvegarde
              </button>
              <Link href="/system/manage">
                <button className="btn-klassci secondary">
                  <Settings className="w-4 h-4" />
                  Système
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="klassci-stat-card">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient}`}></div>
                <div className="relative p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        {stat.trend === 'up' ? (
                          <ArrowUp className="w-4 h-4 text-emerald-500 mr-1" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${
                          stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* Métriques système */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Performances système</h3>
                  </div>
                  <div className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">En ligne</div>
                </div>
                <div className="klassci-card-body">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {systemMetrics.map((metric, index) => (
                      <div key={metric.label} className="text-center">
                        <div className={`w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                          metric.color === 'success' ? 'bg-green-100' :
                          metric.color === 'warning' ? 'bg-yellow-100' :
                          'bg-red-100'
                        }`}>
                          <metric.icon className={`w-8 h-8 ${
                            metric.color === 'success' ? 'text-green-600' :
                            metric.color === 'warning' ? 'text-yellow-600' :
                            'text-red-600'
                          }`} />
                        </div>
                        <div className="text-2xl font-bold text-gray-900 mb-1">
                          {metric.value}%
                        </div>
                        <div className="text-sm text-gray-600 mb-2">{metric.label}</div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-500 ${
                              metric.color === 'success' ? 'bg-green-500' :
                              metric.color === 'warning' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${metric.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Graphique des performances */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <h3 className="klassci-card-title">
                    <BarChart3 className="w-5 h-5" />
                    Analyses & Rapports
                  </h3>
                  <div className="flex gap-2">
                    <button className="btn-klassci secondary">
                      <Filter className="w-4 h-4" />
                      Filtrer
                    </button>
                    <button className="btn-klassci secondary">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="klassci-card-body">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-600 text-sm font-medium">Connexions aujourd'hui</p>
                          <p className="text-2xl font-bold text-blue-900">1,247</p>
                        </div>
                        <Users className="w-8 h-8 text-blue-600" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-600 text-sm font-medium">Cours actifs</p>
                          <p className="text-2xl font-bold text-green-900">23</p>
                        </div>
                        <BookOpen className="w-8 h-8 text-green-600" />
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-600 text-sm font-medium">Certificats émis</p>
                          <p className="text-2xl font-bold text-purple-900">89</p>
                        </div>
                        <Award className="w-8 h-8 text-purple-600" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center border border-gray-200">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">Graphiques de performance</p>
                      <p className="text-sm text-gray-400">Données en temps réel disponibles</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Colonne latérale */}
          <div className="space-y-8">
            
            {/* Activités récentes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Activités récentes</h3>
                  </div>
                </div>
                <div className="klassci-card-body space-y-4">
                  {recentActivitiesData.length === 0 ? (
                    <div className="text-center py-8">
                      <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">Aucune activité récente</p>
                      <p className="text-sm text-gray-400">Les nouvelles activités apparaîtront ici</p>
                    </div>
                  ) : (
                    recentActivitiesData.slice(0, 5).map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                          <Activity className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{activity.description}</p>
                          <p className="text-sm text-gray-600">{activity.user_email || 'Système'}</p>
                          <p className="text-xs text-gray-500">{activity.created_at}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Actions rapides</h3>
                  </div>
                </div>
                <div className="klassci-card-body space-y-3">
                  {[
                    { title: "Créer un cours", icon: BookOpen, color: "blue", href: "/courses/create" },
                    { title: "Ajouter un utilisateur", icon: UserPlus, color: "green", href: "/users/create" },
                    { title: "Générer un rapport", icon: FileText, color: "purple", href: "/statistics/admin" },
                    { title: "Configuration système", icon: Settings, color: "gray", href: "/settings" },
                    { title: "Messages & Support", icon: MessageSquare, color: "orange", href: "/messaging/inbox" }
                  ].map((action, index) => (
                    <Link key={index} href={action.href}>
                      <div className={`p-3 bg-gradient-to-r from-${action.color}-50 to-${action.color}-100 hover:from-${action.color}-100 hover:to-${action.color}-200 rounded-lg transition-all group cursor-pointer border border-${action.color}-200`}>
                        <div className="flex items-center space-x-3">
                          <action.icon className={`w-5 h-5 text-${action.color}-600 group-hover:scale-110 transition-transform`} />
                          <span className={`font-medium text-${action.color}-900`}>{action.title}</span>
                          <ChevronRight className={`w-4 h-4 text-${action.color}-400 ml-auto group-hover:translate-x-1 transition-transform`} />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Utilisateurs récents */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Nouveaux utilisateurs</h3>
                  </div>
                </div>
                <div className="klassci-card-body space-y-3">
                  {recentUsersData.length === 0 ? (
                    <div className="text-center py-6">
                      <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">Aucun nouvel utilisateur</p>
                      <p className="text-sm text-gray-400">Les inscriptions récentes apparaîtront ici</p>
                    </div>
                  ) : (
                    recentUsersData.slice(0, 5).map((user, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer">
                        <Image
                          src={`https://ui-avatars.com/api/?name=${user.full_name}&background=0453cb&color=fff`}
                          alt={user.full_name}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{user.full_name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' ? 'bg-red-100 text-red-700' :
                          user.role === 'teacher' ? 'bg-green-100 text-green-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {user.role === 'admin' ? 'Admin' : user.role === 'teacher' ? 'Enseignant' : 'Étudiant'}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Nouvel Utilisateur KLASSCI */}
      <Modal 
        isOpen={showUserModal} 
        onOpenChange={setShowUserModal}
        placement="center"
        backdrop="opaque"
        size="lg"
        className="klassci-modal"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="modal-header">
                <div className="klassci-modal-title">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <span>KLASSCI - Nouvel Utilisateur</span>
                </div>
              </ModalHeader>
              <ModalBody className="modal-body">
                <div className="klassci-grid-2">
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <User className="w-4 h-4 inline mr-2" />
                      Nom complet
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="Entrez le nom complet"
                      type="text"
                    />
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Email
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="email@klassci.com"
                      type="email"
                    />
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <Shield className="w-4 h-4 inline mr-2" />
                      Rôle utilisateur
                    </label>
                    <select className="klassci-form-select">
                      <option value="">Sélectionnez un rôle</option>
                      <option value="student">Étudiant</option>
                      <option value="teacher">Enseignant</option>
                      <option value="admin">Administrateur</option>
                    </select>
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <Settings className="w-4 h-4 inline mr-2" />
                      Mot de passe temporaire
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="Mot de passe sécurisé"
                      type="password"
                    />
                  </div>
                </div>
              </ModalBody>
              <ModalFooter className="modal-footer">
                <button 
                  className="btn-klassci secondary"
                  onClick={onClose}
                >
                  Annuler
                </button>
                <button 
                  className="btn-klassci primary"
                  onClick={() => {
                    console.log('Création utilisateur KLASSCI')
                    onClose()
                  }}
                >
                  <UserPlus className="w-4 h-4" />
                  Créer l'utilisateur
                </button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal Nouveau Cours */}
      <Modal 
        isOpen={showCourseModal} 
        onOpenChange={setShowCourseModal}
        placement="center"
        backdrop="opaque"
        size="2xl"
        className="klassci-modal"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="modal-header">
                <div className="klassci-modal-title">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span>KLASSCI - Nouveau Cours</span>
                </div>
              </ModalHeader>
              <ModalBody className="modal-body">
                <div className="space-y-6">
                  <div className="klassci-grid-2">
                    <div className="klassci-form-group">
                      <label className="klassci-form-label">
                        <BookOpen className="w-4 h-4 inline mr-2" />
                        Titre du cours
                      </label>
                      <input
                        className="klassci-form-input"
                        placeholder="Ex: Introduction au BTP"
                        type="text"
                      />
                    </div>
                    
                    <div className="klassci-form-group">
                      <label className="klassci-form-label">
                        <User className="w-4 h-4 inline mr-2" />
                        Enseignant
                      </label>
                      <select className="klassci-form-select">
                        <option value="">Sélectionner un enseignant</option>
                        <option value="teacher1">Marie Dubois</option>
                        <option value="teacher2">Pierre Martin</option>
                        <option value="teacher3">Sophie Bernard</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Description
                    </label>
                    <textarea
                      className="klassci-form-input"
                      placeholder="Description complète du cours..."
                      rows={4}
                    />
                  </div>

                  <div className="klassci-grid-2">
                    <div className="klassci-form-group">
                      <label className="klassci-form-label">
                        <Calendar className="w-4 h-4 inline mr-2" />
                        Date de début
                      </label>
                      <input
                        className="klassci-form-input"
                        type="date"
                      />
                    </div>
                    
                    <div className="klassci-form-group">
                      <label className="klassci-form-label">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Durée (heures)
                      </label>
                      <input
                        className="klassci-form-input"
                        placeholder="Ex: 40"
                        type="number"
                      />
                    </div>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter className="modal-footer">
                <button 
                  className="btn-klassci secondary"
                  onClick={onClose}
                >
                  Annuler
                </button>
                <button 
                  className="btn-klassci success"
                  onClick={() => {
                    console.log('Création cours KLASSCI')
                    onClose()
                  }}
                >
                  <BookOpen className="w-4 h-4" />
                  Créer le cours
                </button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}