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
  Play,
  FileText,
  MessageSquare,
  Award,
  TrendingUp,
  Target,
  CheckCircle,
  ArrowRight,
  Video,
  Download,
  Eye,
  Plus,
  ArrowUp,
  ArrowDown,
  Search,
  Bell,
  Sparkles,
  Activity,
  Zap,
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

export default function StudentDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')
  
  const [quickStats, setQuickStats] = useState({
    courses_completed: 0,
    courses_in_progress: 0,
    average_grade: 0,
    study_hours: 0
  })

  const [recentCourses, setRecentCourses] = useState([])
  const [recentActivities, setRecentActivities] = useState([])
  const [upcomingSchedule, setUpcomingSchedule] = useState([])
  const [assignments, setAssignments] = useState([])

  // Récupération des données
  useEffect(() => {
    // Stats principales
    fetch('/api/student/stats')
      .then(res => res.json())
      .then(data => {
        if (data.quick_stats) {
          setQuickStats(data.quick_stats)
        }
      })
      .catch(error => console.error('Erreur stats étudiant:', error))

    // Cours récents
    fetch('/api/student/courses')
      .then(res => res.json())
      .then(data => setRecentCourses(data || []))
      .catch(error => console.error('Erreur cours:', error))

    // Activités récentes
    fetch('/api/student/activities')
      .then(res => res.json())
      .then(data => setRecentActivities(data || []))
      .catch(error => console.error('Erreur activités:', error))

    // Planning
    fetch('/api/student/schedule')
      .then(res => res.json())
      .then(data => setUpcomingSchedule(data || []))
      .catch(error => console.error('Erreur planning:', error))

    // Devoirs
    fetch('/api/student/assignments')
      .then(res => res.json())
      .then(data => setAssignments(data || []))
      .catch(error => console.error('Erreur devoirs:', error))
  }, [])

  const studentData = {
    name: "Étudiant KLASSCI",
    title: "Étudiant BTP",
    avatar: null,
    lastLogin: "Aujourd'hui à 08:00"
  }

  const statsData = [
    {
      title: "Cours Terminés",
      value: quickStats.courses_completed,
      trend: 'up',
      change: '+2 vs mois dernier',
      color: 'green',
      icon: CheckCircle,
    },
    {
      title: "En Cours",
      value: quickStats.courses_in_progress,
      trend: 'up',
      change: '+1 nouveau',
      color: 'blue',
      icon: BookOpen,
    },
    {
      title: "Moyenne Générale",
      value: `${quickStats.average_grade}/20`,
      trend: 'up', 
      change: '+0.8 points',
      color: 'orange',
      icon: Star,
    },
    {
      title: "Heures d'Étude",
      value: `${quickStats.study_hours}h`,
      trend: 'up',
      change: '+15h ce mois',
      color: 'purple',
      icon: Clock,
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
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  KLASSCI Étudiant
                </h1>
                <p className="text-blue-200 text-sm">Dashboard Étudiant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-blue-300" />
              </div>
              <div className="relative">
                <Bell className="w-5 h-5 text-blue-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">ES</span>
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
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Dashboard Étudiant KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Bienvenue, continuez votre parcours de formation BTP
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
                <Link href="/courses">
                  <LiquidGlassButton
                    variant="primary"
                    size="lg"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Mes cours
                  </LiquidGlassButton>
                </Link>
                <Link href="/calendar">
                  <LiquidGlassButton variant="secondary">
                    <Calendar className="w-5 h-5 mr-2" />
                    Planning
                  </LiquidGlassButton>
                </Link>
                <Link href="/activities/assignments">
                  <LiquidGlassButton variant="secondary">
                    <FileText className="w-5 h-5 mr-2" />
                    Devoirs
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
                  <div className="w-10 h-10 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-2xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-green-300" />
                  </div>
                  <h2 className="text-xl font-black text-white">Mes Cours en Cours</h2>
                </div>
                <Link href="/courses">
                  <LiquidGlassButton variant="ghost" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Voir tout
                  </LiquidGlassButton>
                </Link>
              </div>
              <div className="space-y-4">
                {recentCourses.length === 0 ? (
                  <div className="text-center py-12">
                    <BookOpen className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">Aucun cours en cours</h3>
                    <p className="text-blue-200">Vos cours actifs apparaîtront ici</p>
                  </div>
                ) : (
                  recentCourses.slice(0, 4).map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg font-semibold text-white">{course.title}</h4>
                            <p className="text-blue-200 text-sm">
                              Par {course.instructor} • {course.completed_lessons || 0}/{course.total_lessons || 0} leçons
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {course.grade && (
                            <div className="px-2 py-1 bg-green-400/20 text-green-300 rounded-full text-xs font-medium">
                              {course.grade}/20
                            </div>
                          )}
                          <div className="px-2 py-1 bg-blue-400/20 text-blue-300 rounded-full text-xs font-medium">
                            {course.category}
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <div className="flex justify-between text-sm text-blue-200 mb-2">
                          <span>Progression</span>
                          <span className="font-semibold">{course.progress || 0}%</span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${course.progress || 0}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-200">Prochaine session:</p>
                          <p className="font-semibold text-white">{course.next_session || 'À planifier'}</p>
                        </div>
                        <div className="flex space-x-2">
                          <LiquidGlassButton variant="ghost" size="sm">
                            <Play className="w-4 h-4" />
                          </LiquidGlassButton>
                          <LiquidGlassButton variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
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
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-2xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-purple-300" />
                    </div>
                    <h2 className="text-lg font-black text-white">Activités Récentes</h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {recentActivities.length === 0 ? (
                    <div className="text-center py-6">
                      <Activity className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucune activité récente</p>
                      <p className="text-sm text-blue-200">Vos activités apparaîtront ici</p>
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
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 rounded-lg flex items-center justify-center">
                          <Zap className="w-4 h-4 text-blue-300" />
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
                      <p className="text-white font-medium">Aucun cours aujourd'hui</p>
                      <p className="text-sm text-blue-200">Profitez de votre temps libre</p>
                    </div>
                  ) : (
                    upcomingSchedule.slice(0, 3).map((event, index) => (
                      <div key={index} className="p-3 bg-white/5 rounded-xl">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">{event.title}</p>
                            <p className="text-blue-200 text-sm">{event.time}</p>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            event.type === 'course' ? 'bg-green-400/20 text-green-300' :
                            event.type === 'exam' ? 'bg-red-400/20 text-red-300' :
                            'bg-blue-400/20 text-blue-300'
                          }`}>
                            {event.type === 'course' ? 'Cours' : 
                             event.type === 'exam' ? 'Examen' : 'Autre'}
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
                  <Link href="/calendar">
                    <div className="p-4 bg-gradient-to-r from-blue-400/10 to-blue-600/10 rounded-2xl hover:from-blue-400/20 hover:to-blue-600/20 transition-all cursor-pointer group">
                      <Calendar className="w-8 h-8 text-blue-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Planning</p>
                    </div>
                  </Link>
                  <Link href="/activities/assignments">
                    <div className="p-4 bg-gradient-to-r from-orange-400/10 to-orange-600/10 rounded-2xl hover:from-orange-400/20 hover:to-orange-600/20 transition-all cursor-pointer group">
                      <FileText className="w-8 h-8 text-orange-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Devoirs</p>
                    </div>
                  </Link>
                  <Link href="/activities/grades">
                    <div className="p-4 bg-gradient-to-r from-purple-400/10 to-purple-600/10 rounded-2xl hover:from-purple-400/20 hover:to-purple-600/20 transition-all cursor-pointer group">
                      <Award className="w-8 h-8 text-purple-300 mb-2 group-hover:scale-110 transition-transform" />
                      <p className="text-white font-semibold">Mes notes</p>
                    </div>
                  </Link>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </LiquidGlassBackground>
  )
}