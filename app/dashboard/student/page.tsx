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
  Activity
} from 'lucide-react'
import Link from 'next/link'
import {
  LiquidGlassBackground,
  LiquidGlassCard,
  LiquidGlassButton,
  LiquidGlassInput,
  LiquidGlassSelect,
  FloatingOrbe,
  LiquidGlassStatCard,
  LiquidGlassStatsGrid
} from '@/components/ui/LiquidGlass'

export default function StudentDashboard() {
  const [quickStats, setQuickStats] = useState({
    courses_completed: 0,
    courses_in_progress: 0,
    average_grade: 0,
    study_hours: 0
  })

  const [recentActivities, setRecentActivities] = useState([])
  const [myCourses, setMyCourses] = useState([])

  // Récupération des données
  useEffect(() => {
    // Stats principales
    fetch('/api/student/stats')
      .then(res => res.json())
      .then(data => {
        if (data.stats) {
          setQuickStats(data.stats)
        }
      })
      .catch(error => console.error('Erreur stats étudiant:', error))

    // Activités récentes
    fetch('/api/student/activities')
      .then(res => res.json())
      .then(data => setRecentActivities(data || []))
      .catch(error => console.error('Erreur activités:', error))

    // Mes cours
    fetch('/api/student/courses')
      .then(res => res.json())
      .then(data => setMyCourses(data || []))
      .catch(error => console.error('Erreur cours:', error))
  }, [])

  const studentData = {
    name: "Lucas Martin",
    role: "Étudiant BTP - 2ème année",
    avatar: null,
    lastLogin: "Aujourd'hui à 08:30"
  }

  const statsData = [
    {
      title: "Cours Terminés",
      value: quickStats.courses_completed,
      trend: 'up',
      change: '+2 ce mois',
      color: 'green',
      icon: CheckCircle,
      bgGradient: "from-green-50 to-green-100"
    },
    {
      title: "En Cours",  
      value: quickStats.courses_in_progress,
      trend: 'up',
      change: '1 nouveau',
      color: 'blue',
      icon: BookOpen,
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "Moyenne Générale",
      value: `${quickStats.average_grade}/20`,
      trend: 'up', 
      change: '+0.8 points',
      color: 'orange',
      icon: Star,
      bgGradient: "from-orange-50 to-orange-100"
    },
    {
      title: "Heures d'Étude",
      value: `${quickStats.study_hours}h`,
      trend: 'up',
      change: '+15h ce mois',
      color: 'purple',
      icon: Clock,
      bgGradient: "from-purple-50 to-purple-100"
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
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">LM</span>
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
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Dashboard Étudiant KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Bonjour {studentData.name.split(' ')[0]}, continuez votre parcours d'apprentissage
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <LiquidGlassStatsGrid columns={4}>
            {statsData.map((stat, index) => (
              <LiquidGlassStatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                trend={stat.trend}
                change={stat.change}
                icon={stat.icon}
                color={stat.color}
                delay={index * 0.1}
              />
            ))}
          </LiquidGlassStatsGrid>
        </motion.div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mes cours */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-green-400" />
                    Mes Cours en Cours
                  </h3>
                  <Link href="/courses">
                    <LiquidGlassButton variant="secondary" size="sm">
                      <span>Voir tous</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </LiquidGlassButton>
                  </Link>
                </div>
                <div className="space-y-3">
                  {myCourses.length === 0 ? (
                    <div className="text-center py-6">
                      <BookOpen className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucun cours en cours</p>
                      <p className="text-sm text-blue-200">Inscrivez-vous à vos premiers cours</p>
                    </div>
                  ) : (
                    myCourses.slice(0, 4).map((course, index) => (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 + (index * 0.1) }}
                        className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                              <BookOpen className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{course.title}</h4>
                              <p className="text-sm text-blue-200">Par {course.instructor}</p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button className="p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors">
                              <Play className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-gray-500/20 text-gray-300 rounded-lg hover:bg-gray-500/30 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${course.progress || 0}%` }}
                          />
                        </div>
                        <div className="mt-2 text-sm text-blue-200">
                          Progression: {course.progress || 0}%
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>

          {/* Sidebar - Activités récentes */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <Activity className="w-6 h-6 text-green-400" />
                    Activités Récentes
                  </h3>
                </div>
                <div className="space-y-3">
                  {recentActivities.length === 0 ? (
                    <div className="text-center py-6">
                      <Activity className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucune activité récente</p>
                      <p className="text-sm text-blue-200">Vos activités récentes apparaîtront ici</p>
                    </div>
                  ) : (
                    recentActivities.slice(0, 5).map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 + (index * 0.1) }}
                        className="bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-sm font-medium">{activity.title}</p>
                            <p className="text-blue-200 text-xs">{activity.course}</p>
                            <p className="text-blue-300 text-xs mt-1">{activity.time}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </LiquidGlassBackground>
  )
}