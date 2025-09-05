'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Clock, 
  Calendar,
  Star,
  Plus,
  FileText,
  MessageSquare,
  Award,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  BarChart3,
  Video,
  Edit,
  Eye,
  Sparkles,
  Search,
  User,
  ArrowUp,
  ArrowDown,
  Target,
  Zap,
  CheckCircle,
  Play,
  MoreVertical,
  Activity,
  Shield
} from 'lucide-react'
import Link from 'next/link'
import {
  LiquidGlassBackground,
  LiquidGlassCard,
  LiquidGlassButton,
  LiquidGlassInput,
  FloatingOrbe,
  LiquidGlassStatCard,
  LiquidGlassStatsGrid,
  Progress,
  Chip
} from '@/components/ui'

export default function TeacherDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')
  const [showCourseModal, setShowCourseModal] = useState(false)
  
  const [quickStats, setQuickStats] = useState({
    total_students: 0,
    active_courses: 0,
    average_rating: 0,
    completion_rate: 0
  })

  const [myCourses, setMyCourses] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [upcomingSchedule, setUpcomingSchedule] = useState([])
  const [pendingTasks, setPendingTasks] = useState([])

  // Récupération des données
  useEffect(() => {
    // Stats principales
    fetch('/api/teacher/stats')
      .then(res => res.json())
      .then(data => {
        if (data.quick_stats) {
          setQuickStats(data.quick_stats)
        }
      })
      .catch(error => console.error('Erreur stats enseignant:', error))

    // Cours de l'enseignant
    fetch('/api/teacher/courses')
      .then(res => res.json())
      .then(data => setMyCourses(data || []))
      .catch(error => console.error('Erreur cours:', error))

    // Activités récentes
    fetch('/api/teacher/activities')
      .then(res => res.json())
      .then(data => setRecentActivities(data || []))
      .catch(error => console.error('Erreur activités:', error))

    // Planning
    fetch('/api/teacher/schedule')
      .then(res => res.json())
      .then(data => setUpcomingSchedule(data || []))
      .catch(error => console.error('Erreur planning:', error))

    // Tâches en attente
    fetch('/api/teacher/tasks')
      .then(res => res.json())
      .then(data => setPendingTasks(data || []))
      .catch(error => console.error('Erreur tâches:', error))
  }, [])

  const teacherData = {
    name: "Enseignant KLASSCI",
    role: "Enseignant BTP",
    avatar: null,
    lastLogin: "Aujourd'hui à 07:30"
  }

  const statsData = [
    {
      title: "Étudiants Totaux",
      value: quickStats.total_students,
      trend: 'up',
      change: '+12 vs mois dernier',
      color: 'blue',
      icon: Users,
    },
    {
      title: "Cours Actifs",
      value: quickStats.active_courses,
      trend: 'up',
      change: '+2 nouveaux',
      color: 'green',
      icon: BookOpen,
    },
    {
      title: "Note Moyenne",
      value: `${quickStats.average_rating}/5`,
      trend: 'up', 
      change: '+0.2 points',
      color: 'orange',
      icon: Star,
    },
    {
      title: "Taux de Réussite",
      value: `${quickStats.completion_rate}%`,
      trend: 'up',
      change: '+5% ce mois',
      color: 'purple',
      icon: TrendingUp,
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
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  KLASSCI Enseignant
                </h1>
                <p className="text-blue-200 text-sm">Dashboard Enseignant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-blue-300" />
              </div>
              <div className="relative">
                <Bell className="w-5 h-5 text-blue-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-500 rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">TE</span>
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
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Dashboard Enseignant KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Bienvenue, gérez vos cours et accompagnez vos étudiants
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
                  onClick={() => setShowCourseModal(true)}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Nouveau cours
                </LiquidGlassButton>
                <Link href="/videoconference/schedule">
                  <LiquidGlassButton variant="secondary">
                    <Video className="w-5 h-5 mr-2" />
                    Planifier visio
                  </LiquidGlassButton>
                </Link>
                <Link href="/statistics/teacher">
                  <LiquidGlassButton variant="secondary">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Statistiques
                  </LiquidGlassButton>
                </Link>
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
              change={stat.change}
              icon={<stat.icon className="w-6 h-6" />}
              color={stat.color as 'blue' | 'green' | 'purple' | 'orange'}
              delay={index * 0.1}
            />
          ))}
        </LiquidGlassStatsGrid>

        {/* Grille principale Liquid Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mes cours - Large */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <LiquidGlassCard variant="default" className="h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-2xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-purple-300" />
                  </div>
                  <h2 className="text-xl font-black text-white">Mes Cours</h2>
                </div>
                <Link href="/courses">
                  <LiquidGlassButton variant="ghost" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Voir tout
                  </LiquidGlassButton>
                </Link>
              </div>
              <div className="space-y-4">
                {myCourses.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Aucun cours disponible</h3>
                    <p className="text-blue-200">Vos cours enseignés apparaîtront ici</p>
                  </div>
                ) : (
                  myCourses.slice(0, 4).map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-white">{course.title}</h4>
                            <p className="text-blue-200 text-sm flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              {course.students || 0} étudiants • {course.last_activity || 'Pas d\'activité'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            course.status === 'active' ? 'bg-green-400/20 text-green-300' : 'bg-gray-400/20 text-gray-300'
                          }`}>
                            {course.category || 'Général'}
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="flex justify-between text-sm text-blue-200 mb-2">
                          <span>Progression du cours</span>
                          <span className="font-semibold">{course.progress || 0}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-400 to-violet-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress || 0}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-200">Prochaine session:</p>
                          <p className="font-semibold text-white">{course.next_session || 'À planifier'}</p>
                          <p className="text-xs text-blue-200 flex items-center mt-1">
                            <FileText className="w-3 h-3 mr-1" />
                            {course.assignment || 'Aucun devoir en attente'}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <LiquidGlassButton variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </LiquidGlassButton>
                          <LiquidGlassButton variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </LiquidGlassButton>
                          <LiquidGlassButton variant="primary" size="sm">
                            Gérer
                          </LiquidGlassButton>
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
            {/* Activités récentes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <LiquidGlassCard variant="default">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-2xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-green-300" />
                    </div>
                    <h2 className="text-lg font-black text-white">Activités Récentes</h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {recentActivities.length === 0 ? (
                    <div className="text-center py-6">
                      <Activity className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucune activité récente</p>
                      <p className="text-sm text-blue-200">Les activités d'enseignement apparaîtront ici</p>
                    </div>
                  ) : (
                    recentActivities.slice(0, 4).map((activity, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-lg flex items-center justify-center">
                          <Zap className="w-4 h-4 text-purple-300" />
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium">{activity.title}</p>
                          <p className="text-blue-200 text-sm">{activity.created_at}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>

            {/* Planning */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <LiquidGlassCard variant="default">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-2xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-300" />
                  </div>
                  <h2 className="text-lg font-black text-white">Planning Aujourd'hui</h2>
                </div>
                <div className="space-y-3">
                  {upcomingSchedule.length === 0 ? (
                    <div className="text-center py-6">
                      <Calendar className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucun cours planifié</p>
                      <p className="text-sm text-blue-200">Vos cours d'aujourd'hui apparaîtront ici</p>
                    </div>
                  ) : (
                    upcomingSchedule.slice(0, 3).map((event, index) => (
                      <div key={index} className="p-3 bg-white/5 rounded-xl">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">{event.title}</p>
                            <p className="text-blue-200 text-sm">{event.time} • {event.participants || 0} participants</p>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            event.type === 'course' ? 'bg-green-400/20 text-green-300' :
                            event.type === 'meeting' ? 'bg-blue-400/20 text-blue-300' :
                            'bg-orange-400/20 text-orange-300'
                          }`}>
                            {event.type === 'course' ? 'Cours' : 
                             event.type === 'meeting' ? 'Réunion' : 'Correction'}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <LiquidGlassCard variant="default">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-400/20 to-amber-400/20 rounded-2xl flex items-center justify-center">
                    <Zap className="w-5 h-5 text-orange-300" />
                  </div>
                  <h2 className="text-lg font-black text-white">Actions Rapides</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Link href="/messaging">
                    <div className="p-4 bg-gradient-to-r from-green-400/10 to-green-600/10 rounded-2xl hover:from-green-400/20 hover:to-green-600/20 transition-all cursor-pointer group">
                      <MessageSquare className="w-8 h-8 text-green-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Messages</p>
                    </div>
                  </Link>
                  <Link href="/statistics/teacher">
                    <div className="p-4 bg-gradient-to-r from-blue-400/10 to-blue-600/10 rounded-2xl hover:from-blue-400/20 hover:to-blue-600/20 transition-all cursor-pointer group">
                      <BarChart3 className="w-8 h-8 text-blue-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Statistiques</p>
                    </div>
                  </Link>
                  <Link href="/calendar">
                    <div className="p-4 bg-gradient-to-r from-orange-400/10 to-orange-600/10 rounded-2xl hover:from-orange-400/20 hover:to-orange-600/20 transition-all cursor-pointer group">
                      <Calendar className="w-8 h-8 text-orange-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Planning</p>
                    </div>
                  </Link>
                  <Link href="/users/manage">
                    <div className="p-4 bg-gradient-to-r from-purple-400/10 to-purple-600/10 rounded-2xl hover:from-purple-400/20 hover:to-purple-600/20 transition-all cursor-pointer group">
                      <Users className="w-8 h-8 text-purple-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Étudiants</p>
                    </div>
                  </Link>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>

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
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">Nouveau Cours</h2>
                <p className="text-blue-200">Créer un nouveau cours de formation</p>
              </div>
              
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <LiquidGlassInput
                    label="Titre du cours"
                    placeholder="Ex: Gros Œuvre Fondamental"
                    icon={<BookOpen className="w-5 h-5" />}
                  />
                  <LiquidGlassInput
                    label="Catégorie"
                    placeholder="Construction, Management..."
                    icon={<FileText className="w-5 h-5" />}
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
                    console.log('Création cours enseignant KLASSCI')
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