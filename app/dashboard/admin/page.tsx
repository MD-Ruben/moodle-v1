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
  MemoryStick,
  Mail
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import {
  LiquidGlassBackground,
  LiquidGlassCard,
  LiquidGlassButton,
  LiquidGlassInput,
  LiquidGlassSelect,
  FloatingOrbe,
  LiquidGlassStatCard,
  LiquidGlassStatsGrid
} from '@/components/ui'

export default function AdminDashboard() {
  const [showUserModal, setShowUserModal] = useState(false)
  const [showCourseModal, setShowCourseModal] = useState(false)
  const [newUserRole, setNewUserRole] = useState('')
  
  const [quickStats, setQuickStats] = useState({
    active_users: 0,
    completed_courses: 0,
    monthly_revenue: 0,
    satisfaction_rate: 0
  })

  const [systemMetrics, setSystemMetrics] = useState({
    cpu_usage: 0,
    ram_usage: 0,
    storage_usage: 0,
    network_usage: 0
  })

  const [recentActivities, setRecentActivities] = useState([])
  const [recentUsers, setRecentUsers] = useState([])

  // Récupération des données
  useEffect(() => {
    // Stats principales
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        if (data.quick_stats) {
          setQuickStats(data.quick_stats)
        }
        if (data.system_metrics) {
          setSystemMetrics(data.system_metrics)
        }
      })
      .catch(error => console.error('Erreur stats:', error))

    // Activités récentes
    fetch('/api/admin/recent-activities')
      .then(res => res.json())
      .then(data => setRecentActivities(data || []))
      .catch(error => console.error('Erreur activités:', error))

    // Utilisateurs récents
    fetch('/api/admin/recent-users')
      .then(res => res.json())
      .then(data => setRecentUsers(data || []))
      .catch(error => console.error('Erreur utilisateurs:', error))
  }, [])

  const adminData = {
    name: "Administrateur KLASSCI",
    role: "Super Admin",
    avatar: null,
    lastLogin: "Aujourd'hui à 09:30"
  }

  const statsData = [
    {
      title: "Utilisateurs Actifs",
      value: quickStats.active_users,
      trend: 'up',
      change: '+12%',
      color: 'blue',
      icon: Users,
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "Cours Complétés",  
      value: quickStats.completed_courses,
      trend: 'up',
      change: '+8%',
      color: 'green',
      icon: BookOpen,
      bgGradient: "from-green-50 to-green-100"
    },
    {
      title: "Revenus Mensuels",
      value: `${quickStats.monthly_revenue}€`,
      trend: 'up', 
      change: '+15%',
      color: 'purple',
      icon: TrendingUp,
      bgGradient: "from-purple-50 to-purple-100"
    },
    {
      title: "Taux Satisfaction",
      value: `${quickStats.satisfaction_rate}%`,
      trend: 'up',
      change: '+3%',
      color: 'orange',
      icon: Star,
      bgGradient: "from-orange-50 to-orange-100"
    }
  ]

  return (
    <LiquidGlassBackground variant="dark" className="klassci-dashboard">
      {/* Floating Orbes for ambient effect */}
      <FloatingOrbe size="lg" position="top-right" color="blue" delay={0} />
      <FloatingOrbe size="md" position="bottom-left" color="indigo" delay={1} />
      <FloatingOrbe size="sm" position="center" color="purple" delay={2} />
      
      {/* Liquid Glass Navbar */}
      <div className="relative z-20">
        <LiquidGlassCard variant="compact" opacity={5} blur="xl" className="m-6 mb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  KLASSCI Admin
                </h1>
                <p className="text-blue-200 text-sm">Dashboard Administrateur</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-blue-300" />
              </div>
              <div className="relative">
                <Bell className="w-5 h-5 text-blue-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">AK</span>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      <div className="container mx-auto px-6 py-4">
        {/* Header Liquid Glass */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <LiquidGlassCard variant="large" opacity={8} className="text-center">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1 text-left">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex items-center gap-4 mb-4"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Dashboard Admin KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Bienvenue Administrateur, gérez votre plateforme d'apprentissage
                    </p>
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap gap-3 lg:flex-shrink-0"
              >
                <LiquidGlassButton
                  variant="primary"
                  size="lg"
                  onClick={() => setShowUserModal(true)}
                >
                  <UserPlus className="w-5 h-5 mr-2" />
                  Nouvel utilisateur
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="secondary"
                  onClick={() => setShowCourseModal(true)}
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Nouveau cours
                </LiquidGlassButton>
                <LiquidGlassButton variant="secondary">
                  <Database className="w-5 h-5 mr-2" />
                  Sauvegarde
                </LiquidGlassButton>
              </motion.div>
            </div>
          </LiquidGlassCard>
        </motion.div>

        {/* Statistiques Liquid Glass */}
        <LiquidGlassStatsGrid columns={4}>
          {statsData.map((stat, index) => (
            <LiquidGlassStatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              trend={stat.trend as 'up' | 'down' | 'neutral'}
              change={`${stat.change} vs mois dernier`}
              icon={<stat.icon className="w-6 h-6" />}
              color={stat.color as 'blue' | 'green' | 'purple' | 'orange'}
              delay={index * 0.1}
            />
          ))}
        </LiquidGlassStatsGrid>

        {/* Grille principale Liquid Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activités récentes - Large */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <LiquidGlassCard variant="default" className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-2xl flex items-center justify-center">
                    <Activity className="w-5 h-5 text-green-300" />
                  </div>
                  <h2 className="text-xl font-black text-white">Activités Récentes</h2>
                </div>
              </div>
              <div className="space-y-4">
                {recentActivities.length === 0 ? (
                  <div className="text-center py-12">
                    <Activity className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Aucune activité récente</h3>
                    <p className="text-blue-200">Les activités de la plateforme apparaîtront ici</p>
                  </div>
                ) : (
                  recentActivities.slice(0, 6).map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-lg flex items-center justify-center">
                          <Zap className="w-4 h-4 text-blue-300" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{activity.description}</p>
                          <p className="text-blue-200 text-sm">{activity.created_at}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </LiquidGlassCard>
          </motion.div>

          {/* Colonne latérale */}
          <div className="space-y-8">
            {/* Utilisateurs récents */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <LiquidGlassCard variant="default">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-2xl flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-300" />
                    </div>
                    <h2 className="text-lg font-black text-white">Nouveaux Utilisateurs</h2>
                  </div>
                  <Link href="/users/manage">
                    <LiquidGlassButton variant="ghost" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      Voir tout
                    </LiquidGlassButton>
                  </Link>
                </div>
                <div className="space-y-3">
                  {recentUsers.length === 0 ? (
                    <div className="text-center py-6">
                      <Users className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucun nouvel utilisateur</p>
                      <p className="text-sm text-blue-200">Les inscriptions récentes apparaîtront ici</p>
                    </div>
                  ) : (
                    recentUsers.slice(0, 4).map((user, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            {user.name?.split(' ').map(n => n[0]).join('').substring(0, 2) || '??'}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-blue-200 text-sm">{user.email}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                          user.role === 'admin' ? 'bg-red-400/20 text-red-300' :
                          user.role === 'teacher' ? 'bg-green-400/20 text-green-300' :
                          'bg-blue-400/20 text-blue-300'
                        }`}>
                          {user.role === 'admin' ? 'Admin' : user.role === 'teacher' ? 'Enseignant' : 'Étudiant'}
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <LiquidGlassCard variant="default">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-2xl flex items-center justify-center">
                    <Zap className="w-5 h-5 text-orange-300" />
                  </div>
                  <h2 className="text-lg font-black text-white">Actions Rapides</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/courses">
                    <div className="p-4 bg-gradient-to-r from-blue-400/10 to-blue-600/10 rounded-2xl hover:from-blue-400/20 hover:to-blue-600/20 transition-all cursor-pointer group">
                      <BookOpen className="w-8 h-8 text-blue-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Cours</p>
                    </div>
                  </Link>
                  <Link href="/users/manage">
                    <div className="p-4 bg-gradient-to-r from-green-400/10 to-green-600/10 rounded-2xl hover:from-green-400/20 hover:to-green-600/20 transition-all cursor-pointer group">
                      <Users className="w-8 h-8 text-green-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Utilisateurs</p>
                    </div>
                  </Link>
                  <Link href="/statistics/admin">
                    <div className="p-4 bg-gradient-to-r from-purple-400/10 to-purple-600/10 rounded-2xl hover:from-purple-400/20 hover:to-purple-600/20 transition-all cursor-pointer group">
                      <BarChart3 className="w-8 h-8 text-purple-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Stats</p>
                    </div>
                  </Link>
                  <Link href="/settings">
                    <div className="p-4 bg-gradient-to-r from-orange-400/10 to-orange-600/10 rounded-2xl hover:from-orange-400/20 hover:to-orange-600/20 transition-all cursor-pointer group">
                      <Settings className="w-8 h-8 text-orange-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Paramètres</p>
                    </div>
                  </Link>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Liquid Glass - Nouvel Utilisateur */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowUserModal(false)}></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-md"
          >
            <LiquidGlassCard variant="default">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <UserPlus className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">Nouvel Utilisateur</h2>
                <p className="text-blue-200">Créer un nouveau compte KLASSCI</p>
              </div>
              
              <div className="space-y-4">
                <LiquidGlassInput
                  label="Nom complet"
                  placeholder="Entrez le nom complet"
                  icon={<User className="w-5 h-5" />}
                />
                <LiquidGlassInput
                  label="Email"
                  type="email"
                  placeholder="email@klassci.com"
                  icon={<Mail className="w-5 h-5" />}
                />
                <div className="grid grid-cols-2 gap-4">
                  <LiquidGlassSelect
                    label="Rôle"
                    placeholder="Sélectionnez un rôle"
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value)}
                    icon={<Users className="w-5 h-5" />}
                    options={[
                      { value: 'student', label: 'Étudiant' },
                      { value: 'teacher', label: 'Enseignant' },
                      { value: 'admin', label: 'Administrateur' }
                    ]}
                    required
                  />
                  <LiquidGlassInput
                    label="Mot de passe"
                    type="password"
                    placeholder="••••••••"
                    icon={<Shield className="w-5 h-5" />}
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 mt-8">
                <LiquidGlassButton
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowUserModal(false)}
                >
                  Annuler
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    console.log('Création utilisateur KLASSCI')
                    setShowUserModal(false)
                  }}
                >
                  Créer
                </LiquidGlassButton>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      )}

      {/* Modal Liquid Glass - Nouveau Cours */}
      {showCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowCourseModal(false)}></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-2xl"
          >
            <LiquidGlassCard variant="default">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">Nouveau Cours</h2>
                <p className="text-blue-200">Créer un nouveau cours de formation</p>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <LiquidGlassInput
                    label="Titre du cours"
                    placeholder="Ex: Introduction au BTP"
                    icon={<BookOpen className="w-5 h-5" />}
                  />
                  <LiquidGlassInput
                    label="Enseignant"
                    placeholder="Sélectionner un enseignant"
                    icon={<User className="w-5 h-5" />}
                  />
                </div>
                
                <LiquidGlassInput
                  label="Description"
                  placeholder="Description complète du cours..."
                  icon={<FileText className="w-5 h-5" />}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <LiquidGlassInput
                    label="Date de début"
                    placeholder="JJ/MM/AAAA"
                    icon={<Calendar className="w-5 h-5" />}
                  />
                  <LiquidGlassInput
                    label="Durée (heures)"
                    placeholder="Ex: 40"
                    icon={<Clock className="w-5 h-5" />}
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 mt-8">
                <LiquidGlassButton
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowCourseModal(false)}
                >
                  Annuler
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="primary"
                  className="flex-1"
                  onClick={() => {
                    console.log('Création cours KLASSCI')
                    setShowCourseModal(false)
                  }}
                >
                  Créer le cours
                </LiquidGlassButton>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      )}
    </LiquidGlassBackground>
  )
}