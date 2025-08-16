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
} from '@nextui-org/react'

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
    { type: "student", title: "5 nouveaux étudiants inscrits", course: "Gros Œuvre", time: "Il y a 1h" },
    { type: "assignment", title: "15 devoirs à corriger", course: "Sécurité Chantier", time: "Il y a 3h" },
    { type: "message", title: "Message de Pierre Martin", course: "", time: "Il y a 5h" },
    { type: "grade", title: "Notes publiées", course: "Techniques Construction", time: "Il y a 1j" }
  ]

  const upcomingSchedule = [
    { title: "Cours Gros Œuvre", time: "14:00", students: 35, type: "course" },
    { title: "Réunion pédagogique", time: "16:00", students: 8, type: "meeting" },
    { title: "Correction devoirs", time: "18:00", students: 15, type: "grading" }
  ]

  const pendingTasks = [
    { task: "Corriger les devoirs Sécurité", priority: "high", dueDate: "Aujourd'hui" },
    { task: "Préparer cours Techniques", priority: "medium", dueDate: "Demain" },
    { task: "Planifier visioconférence", priority: "low", dueDate: "Cette semaine" },
    { task: "Mettre à jour ressources", priority: "medium", dueDate: "Vendredi" }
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

  const addModule = () => {
    setNewCourse(prev => ({
      ...prev,
      modules: [...prev.modules, { title: '', description: '', duration: '' }]
    }))
  }

  const removeModule = (index) => {
    if (newCourse.modules.length > 1) {
      setNewCourse(prev => ({
        ...prev,
        modules: prev.modules.filter((_, i) => i !== index)
      }))
    }
  }

  const updateModule = (index, field, value) => {
    setNewCourse(prev => ({
      ...prev,
      modules: prev.modules.map((module, i) => 
        i === index ? { ...module, [field]: value } : module
      )
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
      {/* Header moderne */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={48}
                  height={48}
                  className="relative rounded-xl"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  ES BTP Enseignant
                </h1>
                <p className="text-sm text-gray-600">Dashboard enseignant</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Recherche rapide */}
              <div className="hidden md:block">
                <Input
                  placeholder="Rechercher un cours..."
                  startContent={<Search className="w-4 h-4 text-gray-400" />}
                  className="w-64"
                  variant="bordered"
                  radius="lg"
                />
              </div>

              {/* Notifications */}
              <Badge content="4" color="danger" size="sm">
                <Button isIconOnly variant="light" className="text-gray-600">
                  <Bell className="w-5 h-5" />
                </Button>
              </Badge>

              {/* Profile utilisateur */}
              <Dropdown>
                <DropdownTrigger>
                  <div className="flex items-center space-x-3 cursor-pointer">
                    <Avatar 
                      name={teacherData.name.split(' ').map(n => n[0]).join('')}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                      size="sm"
                    />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-semibold">{teacherData.name}</p>
                      <p className="text-xs text-gray-500">{teacherData.title}</p>
                    </div>
                  </div>
                </DropdownTrigger>
                <DropdownMenu>
                  <DropdownItem key="profile" startContent={<User className="w-4 h-4" />}>
                    Mon profil
                  </DropdownItem>
                  <DropdownItem key="settings" startContent={<Settings className="w-4 h-4" />}>
                    Paramètres
                  </DropdownItem>
                  <DropdownItem key="logout" startContent={<LogOut className="w-4 h-4" />} color="danger">
                    Déconnexion
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Bonjour {teacherData.name.split(' ')[0]} ! 👩‍🏫
              </h2>
              <p className="text-gray-600">
                Gérez vos cours et accompagnez vos étudiants BTP
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button
                color="success"
                startContent={<Plus className="w-4 h-4" />}
                className="bg-gradient-to-r from-emerald-500 to-teal-500"
                onPress={() => setIsCreateModalOpen(true)}
              >
                Nouveau cours
              </Button>
              <Link href="/videoconference/schedule">
                <Button
                  variant="bordered"
                  startContent={<Video className="w-4 h-4" />}
                >
                  Planifier visio
                </Button>
              </Link>
              <Link href="/statistics/teacher">
                <Button
                  variant="bordered"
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
            >
              <Card className="relative overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient}`}></div>
                <CardBody className="relative p-6">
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
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Progress 
                      value={stat.percentage} 
                      color="success"
                      className="max-w-full"
                      size="sm"
                    />
                  </div>
                </CardBody>
              </Card>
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
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Mes Cours</h3>
                  </div>
                  <Link href="/courses">
                    <Button variant="light" size="sm" endContent={<ChevronRight className="w-4 h-4" />}>
                      Voir tous
                    </Button>
                  </Link>
                </CardHeader>
                <CardBody className="space-y-4">
                  {myCourses.map((course, index) => (
                    <motion.div
                      key={course.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="border-0 bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                        <CardBody className="p-6">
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
                                className="bg-gradient-to-r from-emerald-500 to-teal-500"
                                onPress={() => handleContinueCourse(course)}
                              >
                                Gérer
                              </Button>
                            </div>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  ))}
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Planning d'aujourd'hui */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Planning Aujourd'hui</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-4">
                  {upcomingSchedule.map((event, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                        {event.type === 'course' && <BookOpen className="w-4 h-4 text-blue-600" />}
                        {event.type === 'meeting' && <Users className="w-4 h-4 text-blue-600" />}
                        {event.type === 'grading' && <FileText className="w-4 h-4 text-blue-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{event.title}</p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {event.time} • {event.students} participants
                        </p>
                      </div>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </motion.div>

            {/* Tâches en attente */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Tâches en attente</h3>
                  </div>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    {pendingTasks.map((task, index) => (
                      <Card key={index} className="border-0 bg-gradient-to-r from-amber-50 to-orange-50">
                        <CardBody className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{task.task}</p>
                              <p className="text-sm text-gray-600">{task.dueDate}</p>
                            </div>
                            <Chip 
                              size="sm" 
                              color={task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'success'}
                              variant="flat"
                            >
                              {task.priority === 'high' ? 'Urgent' : task.priority === 'medium' ? 'Moyen' : 'Faible'}
                            </Chip>
                          </div>
                        </CardBody>
                      </Card>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Activités récentes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Activités récentes</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-100">
                        {activity.type === 'student' && <Users className="w-4 h-4 text-purple-600" />}
                        {activity.type === 'assignment' && <FileText className="w-4 h-4 text-purple-600" />}
                        {activity.type === 'message' && <MessageSquare className="w-4 h-4 text-purple-600" />}
                        {activity.type === 'grade' && <Star className="w-4 h-4 text-purple-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{activity.title}</p>
                        {activity.course && <p className="text-sm text-gray-600">{activity.course}</p>}
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Actions rapides</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-3">
                  {[
                    { icon: MessageSquare, label: "Messages", href: "/messaging", color: "emerald" },
                    { icon: BarChart3, label: "Mes statistiques", href: "/statistics/teacher", color: "blue" },
                    { icon: Calendar, label: "Planning", href: "/calendar", color: "amber" },
                    { icon: Users, label: "Gestion étudiants", href: "/users/manage", color: "purple" }
                  ].map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Card isPressable className="border-0 bg-gray-50/50 hover:bg-gray-100/50">
                        <CardBody className="flex-row items-center space-x-3 p-4">
                          <div className={`w-8 h-8 bg-gradient-to-r from-${action.color}-500 to-${action.color}-600 rounded-lg flex items-center justify-center`}>
                            <action.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium flex-1">{action.label}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </CardBody>
                      </Card>
                    </Link>
                  ))}
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Voir Cours */}
      <Modal 
        isOpen={isViewModalOpen} 
        onClose={() => setIsViewModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedCourse?.title}</h3>
                    <p className="text-sm text-gray-600">Détails du cours</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                {selectedCourse && (
                  <div className="space-y-6">
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between w-full">
                          <h4 className="text-lg font-bold">Informations générales</h4>
                          <Chip color="success" variant="flat">{selectedCourse.category}</Chip>
                        </div>
                      </CardHeader>
                      <CardBody>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-600">Étudiants inscrits</p>
                            <p className="text-lg font-semibold">{selectedCourse.students}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-600">Progression</p>
                            <p className="text-lg font-semibold">{selectedCourse.progress}%</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-600">Statut</p>
                            <Chip size="sm" color={selectedCourse.status === 'active' ? 'success' : 'default'}>
                              {selectedCourse.status === 'active' ? 'Actif' : 'Terminé'}
                            </Chip>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-600">Dernière activité</p>
                            <p className="text-lg font-semibold">{selectedCourse.lastActivity}</p>
                          </div>
                        </div>
                        <Divider className="my-4" />
                        <div>
                          <p className="text-sm font-medium text-gray-600 mb-2">Prochaine session</p>
                          <p className="text-lg font-semibold">{selectedCourse.nextSession}</p>
                        </div>
                        <div className="mt-4">
                          <p className="text-sm font-medium text-gray-600 mb-2">Devoirs</p>
                          <p className="text-gray-900">{selectedCourse.assignment}</p>
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Fermer
                </Button>
                <Button 
                  color="success" 
                  startContent={<Edit className="w-4 h-4" />}
                  onPress={() => {
                    onClose()
                    handleEditCourse(selectedCourse)
                  }}
                >
                  Modifier
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal Créer Cours */}
      <Modal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        size="5xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Créer un nouveau cours</h3>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input
                        label="Titre du cours"
                        placeholder="Ex: Gros Œuvre Fondamental"
                        value={newCourse.title}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, title: e.target.value }))}
                        isRequired
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <Select
                          label="Catégorie"
                          placeholder="Sélectionner..."
                          selectedKeys={newCourse.category ? [newCourse.category] : []}
                          onSelectionChange={(keys) => {
                            const selectedKey = Array.from(keys)[0] as string
                            setNewCourse(prev => ({ ...prev, category: selectedKey }))
                          }}
                          isRequired
                        >
                          {categories.map((category) => (
                            <SelectItem key={category.key} value={category.key}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </Select>
                        <Select
                          label="Niveau"
                          placeholder="Sélectionner..."
                          selectedKeys={newCourse.level ? [newCourse.level] : []}
                          onSelectionChange={(keys) => {
                            const selectedKey = Array.from(keys)[0] as string
                            setNewCourse(prev => ({ ...prev, level: selectedKey }))
                          }}
                          isRequired
                        >
                          {levels.map((level) => (
                            <SelectItem key={level.key} value={level.key}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>
                      <Input
                        label="Durée estimée"
                        placeholder="Ex: 45h"
                        value={newCourse.duration}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, duration: e.target.value }))}
                        startContent={<Clock className="w-4 h-4 text-gray-400" />}
                      />
                    </div>
                    <div className="space-y-4">
                      <Textarea
                        label="Description"
                        placeholder="Décrivez le contenu et les objectifs de votre cours..."
                        value={newCourse.description}
                        onChange={(e) => setNewCourse(prev => ({ ...prev, description: e.target.value }))}
                        minRows={6}
                        isRequired
                      />
                    </div>
                  </div>
                  <Divider />
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold">Modules du cours</h4>
                    </CardHeader>
                    <CardBody className="space-y-3">
                      {newCourse.modules.map((module, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-emerald-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <Input
                            placeholder={`Module ${index + 1} - Titre`}
                            value={module.title}
                            onChange={(e) => updateModule(index, 'title', e.target.value)}
                            className="flex-1"
                          />
                          {newCourse.modules.length > 1 && (
                            <Button
                              isIconOnly
                              color="danger"
                              variant="light"
                              onPress={() => removeModule(index)}
                            >
                              ×
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        color="success"
                        variant="flat"
                        startContent={<Plus className="w-4 h-4" />}
                        onPress={addModule}
                        className="w-fit"
                      >
                        Ajouter un module
                      </Button>
                    </CardBody>
                  </Card>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Annuler
                </Button>
                <Button 
                  color="success" 
                  onPress={handleCreateCourse}
                  startContent={<CheckCircle className="w-4 h-4" />}
                >
                  Créer le cours
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal Éditer Cours */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                    <Edit className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Modifier le cours</h3>
                </div>
              </ModalHeader>
              <ModalBody>
                {selectedCourse && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Titre du cours"
                        value={selectedCourse.title}
                        variant="bordered"
                      />
                      <Select
                        label="Catégorie"
                        selectedKeys={[selectedCourse.category]}
                        variant="bordered"
                      >
                        {categories.map((category) => (
                          <SelectItem key={category.key} value={category.key}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </Select>
                    </div>
                    <Textarea
                      label="Description"
                      placeholder="Description du cours..."
                      variant="bordered"
                      minRows={4}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Nombre d'étudiants max"
                        type="number"
                        value={selectedCourse.students.toString()}
                        variant="bordered"
                      />
                      <Select
                        label="Statut"
                        selectedKeys={[selectedCourse.status]}
                        variant="bordered"
                      >
                        <SelectItem key="active" value="active">Actif</SelectItem>
                        <SelectItem key="completed" value="completed">Terminé</SelectItem>
                        <SelectItem key="draft" value="draft">Brouillon</SelectItem>
                      </Select>
                    </div>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Annuler
                </Button>
                <Button 
                  color="success" 
                  startContent={<CheckCircle className="w-4 h-4" />}
                  onPress={onClose}
                >
                  Sauvegarder
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal Continuer/Gérer Cours */}
      <Modal 
        isOpen={isContinueModalOpen} 
        onClose={() => setIsContinueModalOpen(false)}
        size="3xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Gérer le cours</h3>
                    <p className="text-sm text-gray-600">{selectedCourse?.title}</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                {selectedCourse && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardBody className="text-center p-6">
                          <Users className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                          <h4 className="font-bold mb-2">Étudiants</h4>
                          <p className="text-2xl font-bold text-blue-600">{selectedCourse.students}</p>
                          <p className="text-sm text-gray-600">inscrits</p>
                          <Button color="primary" size="sm" className="mt-3">
                            Voir la liste
                          </Button>
                        </CardBody>
                      </Card>
                      <Card>
                        <CardBody className="text-center p-6">
                          <FileText className="w-12 h-12 mx-auto mb-4 text-emerald-600" />
                          <h4 className="font-bold mb-2">Devoirs</h4>
                          <p className="text-2xl font-bold text-emerald-600">{selectedCourse.assignment.split(' ')[0]}</p>
                          <p className="text-sm text-gray-600">en attente</p>
                          <Button color="success" size="sm" className="mt-3">
                            Corriger
                          </Button>
                        </CardBody>
                      </Card>
                    </div>
                    <Card>
                      <CardHeader>
                        <h4 className="font-bold">Actions rapides</h4>
                      </CardHeader>
                      <CardBody className="space-y-3">
                        {[
                          { icon: Video, label: 'Planifier une visioconférence', color: 'primary' },
                          { icon: FileText, label: 'Créer un nouveau devoir', color: 'success' },
                          { icon: MessageSquare, label: 'Envoyer un message aux étudiants', color: 'warning' },
                          { icon: BarChart3, label: 'Voir les statistiques détaillées', color: 'secondary' }
                        ].map((action, index) => (
                          <Card key={index} isPressable className="border-0 bg-gray-50 hover:bg-gray-100">
                            <CardBody className="flex-row items-center space-x-3 p-4">
                              <action.icon className="w-5 h-5 text-gray-600" />
                              <span className="font-medium flex-1">{action.label}</span>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </CardBody>
                          </Card>
                        ))}
                      </CardBody>
                    </Card>
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Fermer
                </Button>
                <Button 
                  color="success" 
                  startContent={<Eye className="w-4 h-4" />}
                  onPress={() => {
                    onClose()
                    handleViewCourse(selectedCourse)
                  }}
                >
                  Voir détails
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}