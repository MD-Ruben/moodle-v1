'use client'

import { useState } from 'react'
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
  ArrowDown
} from 'lucide-react'
import Link from 'next/link'
import { 
  DashboardNavbar,
  PlanningCard,
  TasksCard,
  ActivitiesCard,
  QuickActionsCard
} from '@/components/dashboard'
import {
  KlassciCard,
  Progress,
  Chip
} from '@/components/ui'
import {
  LiquidGlassCard
} from '@/components/ui/LiquidGlass'

export default function StudentDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')

  // Mock data pour l'étudiant
  const studentData = {
    name: "Lucas Martin",
    title: "Étudiant BTP - 2ème année",
    avatar: "/logo.png",
    stats: {
      coursesCompleted: 8,
      coursesInProgress: 4,
      averageGrade: 16.5,
      studyHours: 120
    }
  }

  const quickStats = [
    {
      title: "Cours Terminés",
      value: "8",
      percentage: 67,
      change: "+2 ce mois",
      trend: "up",
      icon: CheckCircle,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "En Cours",
      value: "4",
      percentage: 33,
      change: "1 nouveau",
      trend: "up",
      icon: BookOpen,
      color: "blue",
      bgGradient: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Moyenne Générale",
      value: "16.5/20",
      percentage: 83,
      change: "+0.8 points",
      trend: "up",
      icon: Star,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Heures d'Étude",
      value: "120h",
      percentage: 75,
      change: "+15h ce mois",
      trend: "up",
      icon: Clock,
      color: "purple",
      bgGradient: "from-purple-500/10 to-pink-500/10"
    }
  ]

  const myCourses = [
    {
      id: 1,
      title: "Gros Œuvre Avancé",
      instructor: "Marie Dubois",
      progress: 85,
      nextSession: "Demain 10:00",
      status: "in_progress",
      category: "Construction",
      grade: 17,
      totalLessons: 12,
      completedLessons: 10,
      color: "emerald"
    },
    {
      id: 2,
      title: "Sécurité sur Chantier",
      instructor: "Pierre Martin",
      progress: 95,
      nextSession: "Vendredi 14:00",
      status: "nearly_complete",
      category: "Sécurité",
      grade: 18,
      totalLessons: 8,
      completedLessons: 8,
      color: "green"
    },
    {
      id: 3,
      title: "Management de Projet",
      instructor: "Sophie Bernard",
      progress: 45,
      nextSession: "Lundi 09:00",
      status: "in_progress",
      category: "Management",
      grade: 15,
      totalLessons: 15,
      completedLessons: 7,
      color: "blue"
    },
    {
      id: 4,
      title: "Installation Électrique",
      instructor: "Thomas Leroy",
      progress: 20,
      nextSession: "Mercredi 16:00",
      status: "just_started",
      category: "Installation",
      grade: null,
      totalLessons: 10,
      completedLessons: 2,
      color: "purple"
    }
  ]

  const recentActivities = [
    { type: "grade" as const, title: "Note reçue : Sécurité Chantier", course: "18/20", time: "Il y a 2h" },
    { type: "assignment" as const, title: "Devoir rendu : Gros Œuvre", course: "Chapitre 10", time: "Il y a 5h" },
    { type: "message" as const, title: "Message de Marie Dubois", course: "", time: "Il y a 1j" },
    { type: "student" as const, title: "Nouveau cours disponible", course: "Installation Électrique", time: "Il y a 2j" }
  ]

  const upcomingSchedule = [
    { title: "Cours Gros Œuvre", time: "10:00", participants: 35, type: "course" as const },
    { title: "TP Sécurité", time: "14:00", participants: 15, type: "course" as const },
    { title: "Examen Management", time: "16:00", participants: 25, type: "grading" as const }
  ]

  const assignments = [
    { task: "Rapport Sécurité Chantier", priority: "high" as const, dueDate: "Demain" },
    { task: "Étude de cas BTP", priority: "medium" as const, dueDate: "Vendredi" },
    { task: "Quiz Installation", priority: "low" as const, dueDate: "La semaine prochaine" },
    { task: "Projet Management", priority: "medium" as const, dueDate: "Dans 2 semaines" }
  ]

  return (
    <div className="klassci-dashboard">
      <DashboardNavbar
        user={{
          name: studentData.name,
          role: studentData.title,
          initials: "LM"
        }}
        title="KLASSCI Moodle"
        subtitle="Plateforme d'apprentissage moderne"
        searchPlaceholder="Rechercher un cours..."
        showSearch={true}
        showNotifications={true}
        notificationCount={2}
      />

      <div className="container mx-auto px-6 py-8">
        {/* Section d'accueil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="klassci-header mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex-1 min-w-0">
              <h2 className="text-4xl font-black text-gray-900 mb-2">
                Bonjour {studentData.name.split(' ')[0]} !
              </h2>
              <p className="text-lg text-gray-600 font-medium">
                Continuez votre parcours de formation BTP
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 lg:flex-shrink-0">
              <Link href="/courses">
                <button className="btn-klassci primary">
                  <BookOpen className="w-4 h-4" />
                  Mes cours
                </button>
              </Link>
              <Link href="/calendar">
                <button className="btn-klassci secondary">
                  <Calendar className="w-4 h-4" />
                  Planning
                </button>
              </Link>
              <Link href="/activities/assignments">
                <button className="btn-klassci secondary">
                  <FileText className="w-4 h-4" />
                  Devoirs
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Statistiques rapides */}
        <div className="klassci-stats-grid mb-8">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="klassci-stat-card"
            >
              <div className="klassci-stat-header">
                <div>
                  <div className="klassci-stat-title">{stat.title}</div>
                  <div className="klassci-stat-value">{stat.value}</div>
                  <div className={`klassci-stat-trend ${stat.trend === 'up' ? 'positive' : 'negative'}`}>
                    {stat.trend === 'up' ? (
                      <ArrowUp className="w-4 h-4" />
                    ) : (
                      <ArrowDown className="w-4 h-4" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className="klassci-stat-icon">
                  <stat.icon />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Mes cours */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <KlassciCard
                title="Mes Cours en Cours"
                icon={<BookOpen className="w-5 h-5" />}
                headerAction={
                  <Link href="/courses">
                    <button className="btn-klassci secondary">
                      <span>Voir tous</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                }
              >
                <div className="space-y-4">
                  {myCourses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <LiquidGlassCard className="border-gray-200/50 hover:border-primary-300/30 transition-all duration-300" variant="default">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className={`w-12 h-12 bg-gradient-to-r from-${course.color}-500 to-${course.color}-600 rounded-xl flex items-center justify-center shimmer-effect`}>
                                <BookOpen className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900">{course.title}</h4>
                                <p className="text-sm text-gray-600">
                                  Par {course.instructor} • {course.completedLessons}/{course.totalLessons} leçons
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-3">
                              {course.grade && (
                                <Chip color="success" variant="flat" size="sm">
                                  {course.grade}/20
                                </Chip>
                              )}
                              <Chip color={course.status === 'nearly_complete' ? 'warning' : 'primary'} variant="flat" size="sm">
                                {course.category}
                              </Chip>
                            </div>
                          </div>
                          
                          <div className="mb-4">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>Progression</span>
                              <span className="font-semibold">{course.progress}%</span>
                            </div>
                            <Progress 
                              value={course.progress} 
                              color="success"
                              className="max-w-full"
                              size="md"
                            />
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium text-gray-600">Prochaine session:</p>
                              <p className="font-semibold text-gray-900">{course.nextSession}</p>
                            </div>
                            <div className="flex space-x-2">
                              <button className="glassmorphism p-3 text-blue-600 hover:bg-blue-50/50 transition-all duration-300 hover:scale-105">
                                <Play className="w-4 h-4" />
                              </button>
                              <button className="glassmorphism p-3 text-gray-600 hover:bg-gray-50/50 transition-all duration-300 hover:scale-105">
                                <FileText className="w-4 h-4" />
                              </button>
                              <button className="glassmorphism p-3 text-green-600 hover:bg-green-50/50 transition-all duration-300 hover:scale-105">
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                      </LiquidGlassCard>
                    </motion.div>
                  ))}
                </div>
              </KlassciCard>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <PlanningCard events={upcomingSchedule} delay={0} />
            <TasksCard tasks={assignments} delay={0.2} />
            <ActivitiesCard activities={recentActivities} delay={0.4} />
            <QuickActionsCard 
              actions={[
                { icon: MessageSquare, label: "Messages", href: "/messaging", color: "emerald" },
                { icon: Calendar, label: "Planning", href: "/calendar", color: "blue" },
                { icon: FileText, label: "Devoirs", href: "/activities/assignments", color: "amber" },
                { icon: Award, label: "Mes notes", href: "/activities/grades", color: "purple" }
              ]}
              delay={0.6}
            />
          </div>
        </div>
      </div>
    </div>
  )
}