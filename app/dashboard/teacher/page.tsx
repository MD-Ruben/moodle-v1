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
  MoreVertical
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  DashboardNavbar, 
  PlanningCard, 
  TasksCard, 
  ActivitiesCard, 
  QuickActionsCard 
} from '@/components/dashboard'
import {
  Card,
  CardBody,
  CardHeader,
  Chip,
  Avatar,
  Progress,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  Select,
  SelectItem,
  Divider,
  Switch
} from '@heroui/react'
import {
  LiquidGlassCard
} from '@/components/ui/LiquidGlass'

export default function TeacherDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isViewModalOpen, setIsViewModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isContinueModalOpen, setIsContinueModalOpen] = useState(false)
  const [newCourse, setNewCourse] = useState({
    title: '',
    description: '',
    category: '',
    level: '',
    duration: '',
    objectives: [''],
    modules: [{ title: '', description: '', duration: '' }]
  })

  // Mock data pour l'enseignant
  const teacherData = {
    name: "Marie Dubois",
    title: "Professeur Senior BTP",
    avatar: "/logo.png",
    stats: {
      totalStudents: 156,
      activeCourses: 8,
      averageRating: 4.8,
      completionRate: 87
    }
  }

  const quickStats = [
    {
      title: "Étudiants Totaux",
      value: "156",
      percentage: 78,
      change: "+12 ce mois",
      trend: "up",
      icon: Users,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Cours Actifs",
      value: "8",
      percentage: 100,
      change: "+2 nouveaux",
      trend: "up",
      icon: BookOpen,
      color: "blue",
      bgGradient: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Note Moyenne",
      value: "4.8/5",
      percentage: 96,
      change: "+0.2 points",
      trend: "up",
      icon: Star,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Taux de Réussite",
      value: "87%",
      percentage: 87,
      change: "+5% ce mois",
      trend: "up",
      icon: TrendingUp,
      color: "rose",
      bgGradient: "from-rose-500/10 to-pink-500/10"
    }
  ]

  const myCourses = [
    {
      id: 1,
      title: "Gros Œuvre Fondamental",
      students: 35,
      progress: 78,
      lastActivity: "Il y a 2h",
      status: "active",
      category: "Construction",
      nextSession: "Aujourd'hui 14:00",
      assignment: "15 devoirs en attente",
      color: "emerald"
    },
    {
      id: 2,
      title: "Techniques de Construction",
      students: 28,
      progress: 65,
      lastActivity: "Il y a 5h",
      status: "active",
      category: "Technique",
      nextSession: "Demain 10:00",
      assignment: "8 devoirs en attente",
      color: "blue"
    },
    {
      id: 3,
      title: "Sécurité sur Chantier",
      students: 42,
      progress: 92,
      lastActivity: "Il y a 1j",
      status: "completed",
      category: "Sécurité",
      nextSession: "Lundi 09:00",
      assignment: "Tous corrigés",
      color: "green"
    },
    {
      id: 4,
      title: "Gestion de Projet BTP",
      students: 18,
      progress: 34,
      lastActivity: "Il y a 3h",
      status: "active",
      category: "Management",
      nextSession: "Vendredi 16:00",
      assignment: "5 devoirs en attente",
      color: "purple"
    }
  ]

  const recentActivities = [
    { type: "student" as const, title: "5 nouveaux étudiants inscrits", course: "Gros Œuvre", time: "Il y a 1h" },
    { type: "assignment" as const, title: "15 devoirs à corriger", course: "Sécurité Chantier", time: "Il y a 3h" },
    { type: "message" as const, title: "Message de Pierre Martin", course: "", time: "Il y a 5h" },
    { type: "grade" as const, title: "Notes publiées", course: "Techniques Construction", time: "Il y a 1j" }
  ]

  const upcomingSchedule = [
    { title: "Cours Gros Œuvre", time: "14:00", participants: 35, type: "course" as const },
    { title: "Réunion pédagogique", time: "16:00", participants: 8, type: "meeting" as const },
    { title: "Correction devoirs", time: "18:00", participants: 15, type: "grading" as const }
  ]

  const pendingTasks = [
    { task: "Corriger les devoirs Sécurité", priority: "high" as const, dueDate: "Aujourd'hui" },
    { task: "Préparer cours Techniques", priority: "medium" as const, dueDate: "Demain" },
    { task: "Planifier visioconférence", priority: "low" as const, dueDate: "Cette semaine" },
    { task: "Mettre à jour ressources", priority: "medium" as const, dueDate: "Vendredi" }
  ]

  const categories = [
    { key: 'gros-oeuvre', label: 'Gros Œuvre' },
    { key: 'second-oeuvre', label: 'Second Œuvre' },
    { key: 'genie-civil', label: 'Génie Civil' },
    { key: 'securite', label: 'Sécurité' },
    { key: 'management', label: 'Management' },
    { key: 'installation', label: 'Installation' }
  ]

  const levels = [
    { key: 'debutant', label: 'Débutant' },
    { key: 'intermediaire', label: 'Intermédiaire' },
    { key: 'avance', label: 'Avancé' },
    { key: 'expert', label: 'Expert' }
  ]

  const handleViewCourse = (course) => {
    setSelectedCourse(course)
    setIsViewModalOpen(true)
  }

  const handleEditCourse = (course) => {
    setSelectedCourse(course)
    setIsEditModalOpen(true)
  }

  const handleContinueCourse = (course) => {
    setSelectedCourse(course)
    setIsContinueModalOpen(true)
  }

  const handleCreateCourse = () => {
    console.log('Création du cours:', newCourse)
    setIsCreateModalOpen(false)
    // Reset form
    setNewCourse({
      title: '',
      description: '',
      category: '',
      level: '',
      duration: '',
      objectives: [''],
      modules: [{ title: '', description: '', duration: '' }]
    })
  }

  return (
    <div className="klassci-dashboard">
      <DashboardNavbar
        user={{
          name: teacherData.name,
          role: teacherData.title,
          initials: "MD"
        }}
        title="KLASSCI Moodle"
        subtitle="Plateforme d'apprentissage moderne"
        searchPlaceholder="Rechercher un cours..."
        notificationCount={4}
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
                Bonjour {teacherData.name.split(' ')[0]} !
              </h2>
              <p className="text-lg text-gray-600 font-medium">
                Gérez vos cours et accompagnez vos étudiants BTP
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 lg:flex-shrink-0">
              <Button
                color="primary"
                startContent={<Plus className="w-4 h-4" />}
                className="btn-klassci primary"
                onPress={() => setIsCreateModalOpen(true)}
              >
                Nouveau cours
              </Button>
              <Link href="/videoconference/schedule">
                <Button
                  color="default"
                  variant="bordered"
                  className="btn-klassci secondary"
                  startContent={<Video className="w-4 h-4" />}
                >
                  Planifier visio
                </Button>
              </Link>
              <Link href="/statistics/teacher">
                <Button
                  color="default"
                  variant="bordered"
                  className="btn-klassci secondary"
                  startContent={<BarChart3 className="w-4 h-4" />}
                >
                  Statistiques
                </Button>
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
              className="hover:scale-105 transition-all duration-300"
            >
              <LiquidGlassCard variant="compact">
                <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">{stat.title}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className={`flex items-center text-xs font-medium ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? (
                      <ArrowUp className="w-3 h-3 mr-1" />
                    ) : (
                      <ArrowDown className="w-3 h-3 mr-1" />
                    )}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-r from-${stat.color}-500/10 to-${stat.color}-600/10 shimmer-effect`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
              </div>
              </LiquidGlassCard>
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
              <div className="klassci-card">
                <div className="klassci-card-header">
                  <h3 className="klassci-card-title">
                    <BookOpen className="w-5 h-5" />
                    Mes Cours
                  </h3>
                  <Link href="/courses">
                    <Button className="btn-klassci secondary" size="sm" endContent={<ChevronRight className="w-4 h-4" />}>
                      Voir tous
                    </Button>
                  </Link>
                </div>
                <div className="klassci-card-body space-y-4">
                  {myCourses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <div className="card-glass hover:border-primary-300/30 transition-all duration-300">
                        <div className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className={`w-12 h-12 bg-gradient-to-r from-${course.color}-500 to-${course.color}-600 rounded-xl flex items-center justify-center`}>
                                <BookOpen className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h4 className="text-lg font-semibold text-gray-900">{course.title}</h4>
                                <p className="text-sm text-gray-600 flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {course.students} étudiants • {course.lastActivity}
                                </p>
                              </div>
                            </div>
                            <Chip 
                              color={course.status === 'active' ? 'success' : 'default'} 
                              variant="flat" 
                              size="sm"
                            >
                              {course.category}
                            </Chip>
                          </div>
                          
                          <div className="mb-4">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                              <span>Progression du cours</span>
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
                              <p className="text-xs text-gray-500 flex items-center mt-1">
                                <FileText className="w-3 h-3 mr-1" />
                                {course.assignment}
                              </p>
                            </div>
                            <div className="flex space-x-2">
                              <Button 
                                isIconOnly
                                variant="light"
                                size="sm"
                                onPress={() => handleViewCourse(course)}
                              >
                                <Eye className="w-4 h-4" />
                              </Button>
                              <Button 
                                isIconOnly
                                variant="light"
                                size="sm"
                                onPress={() => handleEditCourse(course)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button 
                                color="success"
                                size="sm"
                                className="btn-klassci primary"
                                onPress={() => handleContinueCourse(course)}
                              >
                                Gérer
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <PlanningCard events={upcomingSchedule} delay={0} />
            <TasksCard tasks={pendingTasks} delay={0.2} />
            <ActivitiesCard activities={recentActivities} delay={0.4} />
            <QuickActionsCard 
              actions={[
                { icon: MessageSquare, label: "Messages", href: "/messaging", color: "emerald" },
                { icon: BarChart3, label: "Mes statistiques", href: "/statistics/teacher", color: "blue" },
                { icon: Calendar, label: "Planning", href: "/calendar", color: "amber" },
                { icon: Users, label: "Gestion étudiants", href: "/users/manage", color: "purple" }
              ]}
              delay={0.6}
            />
          </div>
        </div>
      </div>
    </div>
  )
}