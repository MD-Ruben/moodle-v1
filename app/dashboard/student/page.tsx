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
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  BarChart3,
  User,
  Sparkles,
  Search,
  ArrowUp,
  ArrowDown,
  Target,
  Zap,
  Trophy,
  BookMarked,
  CheckCircle,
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
  Divider
} from '@nextui-org/react'

export default function StudentDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [isContinueModalOpen, setIsContinueModalOpen] = useState(false)

  // Mock data pour l'étudiant
  const studentData = {
    name: "Pierre Martin",
    level: "2ème année BTP",
    avatar: "/logo.png",
    stats: {
      coursesCompleted: 12,
      totalCourses: 18,
      averageGrade: 16.5,
      studyTime: 45
    }
  }

  const quickStats = [
    {
      title: "Cours Complétés",
      value: `${studentData.stats.coursesCompleted}/${studentData.stats.totalCourses}`,
      percentage: Math.round((studentData.stats.coursesCompleted / studentData.stats.totalCourses) * 100),
      change: "+3 cette semaine",
      trend: "up",
      icon: BookOpen,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Moyenne Générale",
      value: `${studentData.stats.averageGrade}/20`,
      percentage: Math.round((studentData.stats.averageGrade / 20) * 100),
      change: "+0.5 points",
      trend: "up",
      icon: Star,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Temps d'Étude",
      value: `${studentData.stats.studyTime}h`,
      percentage: 75,
      change: "+5h cette semaine",
      trend: "up",
      icon: Clock,
      color: "blue",
      bgGradient: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Classement",
      value: "3ème",
      percentage: 90,
      change: "+2 positions",
      trend: "up",
      icon: Trophy,
      color: "rose",
      bgGradient: "from-rose-500/10 to-pink-500/10"
    }
  ]

  const currentCourses = [
    {
      id: 1,
      title: "Gros Œuvre Avancé",
      progress: 75,
      nextLesson: "Fondations spéciales",
      instructor: "M. Dubois",
      category: "Construction",
      dueDate: "2024-01-20",
      status: "active",
      color: "emerald"
    },
    {
      id: 2,
      title: "Sécurité Chantier",
      progress: 90,
      nextLesson: "EPI et procédures",
      instructor: "Mme Leroy",
      category: "Sécurité",
      dueDate: "2024-01-18",
      status: "active",
      color: "blue"
    },
    {
      id: 3,
      title: "Second Œuvre",
      progress: 45,
      nextLesson: "Installations électriques",
      instructor: "M. Bernard",
      category: "Installation",
      dueDate: "2024-01-25",
      status: "active",
      color: "amber"
    }
  ]

  const recentActivities = [
    { 
      type: "course", 
      title: "Nouveau chapitre disponible", 
      course: "Gros Œuvre", 
      time: "Il y a 2h",
      icon: BookOpen,
      color: "success"
    },
    { 
      type: "grade", 
      title: "Note reçue: 18/20", 
      course: "Sécurité Chantier", 
      time: "Il y a 5h",
      icon: Star,
      color: "warning"
    },
    { 
      type: "message", 
      title: "Message de M. Dubois", 
      course: "", 
      time: "Il y a 1j",
      icon: MessageSquare,
      color: "primary"
    },
    { 
      type: "assignment", 
      title: "Devoir à rendre", 
      course: "Second Œuvre", 
      time: "Il y a 2j",
      icon: FileText,
      color: "secondary"
    }
  ]

  const upcomingEvents = [
    { title: "Examen Sécurité", date: "20 Jan", time: "14:00", type: "exam", color: "danger" },
    { title: "TP Gros Œuvre", date: "22 Jan", time: "10:00", type: "practical", color: "success" },
    { title: "Conférence BTP", date: "25 Jan", time: "16:00", type: "conference", color: "primary" }
  ]

  const handleContinueCourse = (course) => {
    setSelectedCourse(course)
    setIsContinueModalOpen(true)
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
                  ES BTP Étudiant
                </h1>
                <p className="text-sm text-gray-600">Dashboard étudiant</p>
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
              <Badge content="2" color="danger" size="sm">
                <Button isIconOnly variant="light" className="text-gray-600">
                  <Bell className="w-5 h-5" />
                </Button>
              </Badge>

              {/* Profile utilisateur */}
              <Dropdown>
                <DropdownTrigger>
                  <div className="flex items-center space-x-3 cursor-pointer">
                    <Avatar 
                      name={studentData.name.split(' ').map(n => n[0]).join('')}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                      size="sm"
                    />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-semibold">{studentData.name}</p>
                      <p className="text-xs text-gray-500">{studentData.level}</p>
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
                Bonjour {studentData.name.split(' ')[0]} ! 👋
              </h2>
              <p className="text-gray-600">
                Continuez votre parcours d'apprentissage en BTP
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Link href="/courses">
                <Button
                  color="success"
                  startContent={<BookOpen className="w-4 h-4" />}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500"
                >
                  Mes cours
                </Button>
              </Link>
              <Link href="/calendar">
                <Button
                  variant="bordered"
                  startContent={<Calendar className="w-4 h-4" />}
                >
                  Planning
                </Button>
              </Link>
              <Link href="/statistics/student">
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

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* Cours actuels */}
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
                    <h3 className="text-xl font-bold">Mes Cours Actuels</h3>
                  </div>
                  <Link href="/courses">
                    <Button variant="light" size="sm" endContent={<ChevronRight className="w-4 h-4" />}>
                      Voir tous
                    </Button>
                  </Link>
                </CardHeader>
                <CardBody className="space-y-4">
                  {currentCourses.map((course, index) => (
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
                                  <User className="w-4 h-4 mr-1" />
                                  {course.instructor}
                                </p>
                              </div>
                            </div>
                            <Chip 
                              color="success" 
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
                              <p className="text-sm font-medium text-gray-600">Prochain cours:</p>
                              <p className="font-semibold text-gray-900">{course.nextLesson}</p>
                              <p className="text-xs text-gray-500 flex items-center mt-1">
                                <Calendar className="w-3 h-3 mr-1" />
                                Échéance: {course.dueDate}
                              </p>
                            </div>
                            <Button 
                              color="success"
                              startContent={<Play className="w-4 h-4" />}
                              className="bg-gradient-to-r from-emerald-500 to-teal-500"
                              onPress={() => handleContinueCourse(course)}
                            >
                              Continuer
                            </Button>
                          </div>
                        </CardBody>
                      </Card>
                    </motion.div>
                  ))}
                </CardBody>
              </Card>
            </motion.div>

            {/* Objectifs et badges */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Réalisations</h3>
                  </div>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { title: "Premier cours complété", icon: CheckCircle, earned: true, color: "success" },
                      { title: "Moyenne > 15/20", icon: Star, earned: true, color: "warning" },
                      { title: "10 cours complétés", icon: Trophy, earned: false, color: "default" }
                    ].map((achievement, index) => (
                      <Card key={index} className={`border-0 ${achievement.earned ? 'bg-gradient-to-r from-emerald-50 to-teal-50' : 'bg-gray-50'}`}>
                        <CardBody className="text-center p-4">
                          <achievement.icon className={`w-8 h-8 mx-auto mb-2 ${
                            achievement.earned ? 'text-emerald-600' : 'text-gray-400'
                          }`} />
                          <p className="text-sm font-medium">{achievement.title}</p>
                          <Chip 
                            size="sm" 
                            color={achievement.earned ? "success" : "default"}
                            variant="flat"
                            className="mt-2"
                          >
                            {achievement.earned ? "Obtenu" : "À débloquer"}
                          </Chip>
                        </CardBody>
                      </Card>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Activités récentes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Activités récentes</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${activity.color}-100`}>
                        <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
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

            {/* Événements à venir */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-rose-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Événements à venir</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-3">
                  {upcomingEvents.map((event, index) => (
                    <Card key={index} className="border-0 bg-gray-50/50 hover:bg-gray-100/50">
                      <CardBody className="flex-row items-center justify-between p-4">
                        <div className="flex items-center space-x-3">
                          <div className="text-center">
                            <p className="text-xs font-medium text-gray-500">JAN</p>
                            <p className="text-lg font-bold text-gray-900">{event.date.split(' ')[0]}</p>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{event.title}</p>
                            <p className="text-sm text-gray-600 flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {event.time}
                            </p>
                          </div>
                        </div>
                        <Chip 
                          size="sm" 
                          color={event.color}
                          variant="flat"
                        >
                          {event.type === 'exam' ? 'Examen' : 
                           event.type === 'practical' ? 'TP' : 'Conférence'}
                        </Chip>
                      </CardBody>
                    </Card>
                  ))}
                </CardBody>
              </Card>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Actions rapides</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-3">
                  {[
                    { icon: MessageSquare, label: "Messages", href: "/messaging", color: "emerald" },
                    { icon: Calendar, label: "Planning", href: "/calendar", color: "blue" },
                    { icon: BarChart3, label: "Mes statistiques", href: "/statistics/student", color: "amber" },
                    { icon: Users, label: "Forums", href: "/forums", color: "purple" }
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

      {/* Modal Continuer Cours */}
      <Modal 
        isOpen={isContinueModalOpen} 
        onClose={() => setIsContinueModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <Play className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Continuer le cours</h3>
                    <p className="text-sm text-gray-600">{selectedCourse?.title}</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                {selectedCourse && (
                  <div className="space-y-6">
                    {/* Progress Overview */}
                    <Card>
                      <CardHeader>
                        <h4 className="text-lg font-bold">Votre progression</h4>
                      </CardHeader>
                      <CardBody>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Progression globale</span>
                            <span className="font-bold text-lg">{selectedCourse.progress}%</span>
                          </div>
                          <Progress 
                            value={selectedCourse.progress} 
                            color="success" 
                            className="max-w-full"
                            size="lg"
                          />
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-emerald-600">{Math.floor(selectedCourse.progress * 0.12)}</p>
                              <p className="text-sm text-gray-600">Modules complétés</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600">{Math.floor(15 - (selectedCourse.progress * 0.12))}</p>
                              <p className="text-sm text-gray-600">Modules restants</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-bold text-amber-600">{Math.floor(selectedCourse.progress * 0.5)}h</p>
                              <p className="text-sm text-gray-600">Temps étudié</p>
                            </div>
                          </div>
                        </div>
                      </CardBody>
                    </Card>

                    {/* Next Lesson */}
                    <Card>
                      <CardHeader>
                        <h4 className="text-lg font-bold">Prochaine leçon</h4>
                      </CardHeader>
                      <CardBody>
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900 mb-2">{selectedCourse.nextLesson}</h5>
                            <p className="text-gray-600 mb-3">Cette leçon couvre les aspects fondamentaux que vous devez maîtriser pour progresser dans le cours.</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                <span>45 minutes</span>
                              </div>
                              <div className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                <span>Niveau intermédiaire</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardBody>
                    </Card>

                    {/* Quick Actions */}
                    <Card>
                      <CardHeader>
                        <h4 className="text-lg font-bold">Actions rapides</h4>
                      </CardHeader>
                      <CardBody>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { 
                              icon: Play, 
                              title: 'Reprendre la leçon', 
                              description: 'Continuer là où vous vous êtes arrêté',
                              color: 'success',
                              action: 'continue'
                            },
                            { 
                              icon: BookOpen, 
                              title: 'Voir le programme', 
                              description: 'Consulter tous les modules du cours',
                              color: 'primary',
                              action: 'syllabus'
                            },
                            { 
                              icon: FileText, 
                              title: 'Mes devoirs', 
                              description: 'Voir les devoirs en cours et à venir',
                              color: 'warning',
                              action: 'assignments'
                            },
                            { 
                              icon: MessageSquare, 
                              title: 'Forum du cours', 
                              description: 'Poser des questions à la communauté',
                              color: 'secondary',
                              action: 'forum'
                            }
                          ].map((action, index) => (
                            <Card key={index} isPressable className="border-0 bg-gray-50 hover:bg-gray-100">
                              <CardBody className="p-4">
                                <div className="flex items-start space-x-3">
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                    action.color === 'success' ? 'bg-emerald-100' :
                                    action.color === 'primary' ? 'bg-blue-100' :
                                    action.color === 'warning' ? 'bg-amber-100' : 'bg-purple-100'
                                  }`}>
                                    <action.icon className={`w-5 h-5 ${
                                      action.color === 'success' ? 'text-emerald-600' :
                                      action.color === 'primary' ? 'text-blue-600' :
                                      action.color === 'warning' ? 'text-amber-600' : 'text-purple-600'
                                    }`} />
                                  </div>
                                  <div className="flex-1">
                                    <h6 className="font-semibold text-gray-900 mb-1">{action.title}</h6>
                                    <p className="text-sm text-gray-600">{action.description}</p>
                                  </div>
                                </div>
                              </CardBody>
                            </Card>
                          ))}
                        </div>
                      </CardBody>
                    </Card>

                    {/* Recent Activity */}
                    <Card>
                      <CardHeader>
                        <h4 className="text-lg font-bold">Activité récente</h4>
                      </CardHeader>
                      <CardBody>
                        <div className="space-y-3">
                          {[
                            { 
                              type: 'completion',
                              title: 'Module "Bases du génie civil" complété',
                              time: 'Il y a 2 jours',
                              icon: CheckCircle,
                              color: 'text-emerald-600'
                            },
                            { 
                              type: 'grade',
                              title: 'Note reçue: 16/20 pour le quiz',
                              time: 'Il y a 3 jours',
                              icon: Star,
                              color: 'text-amber-600'
                            },
                            { 
                              type: 'assignment',
                              title: 'Devoir "Calculs de charge" soumis',
                              time: 'Il y a 5 jours',
                              icon: FileText,
                              color: 'text-blue-600'
                            }
                          ].map((activity, index) => (
                            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                              <activity.icon className={`w-5 h-5 ${activity.color}`} />
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">{activity.title}</p>
                                <p className="text-sm text-gray-600">{activity.time}</p>
                              </div>
                            </div>
                          ))}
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
                  color="primary" 
                  startContent={<BookOpen className="w-4 h-4" />}
                  variant="bordered"
                >
                  Voir le programme
                </Button>
                <Button 
                  color="success" 
                  startContent={<Play className="w-4 h-4" />}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500"
                  onPress={() => {
                    onClose()
                    // Redirection vers la leçon
                    window.location.href = `/course/${selectedCourse?.id}/lesson`
                  }}
                >
                  Reprendre la leçon
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}