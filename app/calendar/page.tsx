'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { 
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  BookOpen,
  Video,
  FileText,
  Plus,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Bell,
  Settings,
  LogOut,
  User,
  MapPin
} from 'lucide-react'
import { 
  Input,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Select,
  SelectItem,
  Avatar,
  Badge,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  Divider
} from '@nextui-org/react'

interface CalendarEvent {
  id: number
  title: string
  description: string
  date: string
  time: string
  duration: number
  type: 'course' | 'exam' | 'assignment' | 'meeting' | 'video'
  course: string
  instructor: string
  location: string
  status: 'scheduled' | 'completed' | 'cancelled'
  isImportant: boolean
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [viewMode, setViewMode] = useState('month')
  const [filterType, setFilterType] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [isEventModalOpen, setIsEventModalOpen] = useState(false)

  // Mock data - événements du calendrier
  const events: CalendarEvent[] = [
    {
      id: 1,
      title: "Cours Gros Œuvre Avancé",
      description: "Étude des fondations spéciales et techniques avancées",
      date: "2024-01-18",
      time: "14:00",
      duration: 120,
      type: "course",
      course: "Gros Œuvre Fondamental",
      instructor: "M. Dubois",
      location: "Salle A-101",
      status: "scheduled",
      isImportant: false
    },
    {
      id: 2,
      title: "Examen Sécurité Chantier",
      description: "Évaluation sur les procédures de sécurité et EPI",
      date: "2024-01-20",
      time: "09:00",
      duration: 180,
      type: "exam",
      course: "Sécurité Chantier",
      instructor: "Mme Leroy",
      location: "Salle B-205",
      status: "scheduled",
      isImportant: true
    },
    {
      id: 3,
      title: "Remise Projet Second Œuvre",
      description: "Date limite pour rendre le projet d'installations électriques",
      date: "2024-01-22",
      time: "23:59",
      duration: 0,
      type: "assignment",
      course: "Second Œuvre",
      instructor: "M. Bernard",
      location: "En ligne",
      status: "scheduled",
      isImportant: true
    },
    {
      id: 4,
      title: "Visioconférence Management",
      description: "Session interactive sur la gestion de projet BTP",
      date: "2024-01-19",
      time: "16:00",
      duration: 90,
      type: "video",
      course: "Management Projet",
      instructor: "Mme Durant",
      location: "Zoom",
      status: "scheduled",
      isImportant: false
    },
    {
      id: 5,
      title: "TP Pratique Gros Œuvre",
      description: "Travaux pratiques sur chantier école",
      date: "2024-01-25",
      time: "08:30",
      duration: 240,
      type: "course",
      course: "Gros Œuvre Fondamental",
      instructor: "M. Dubois",
      location: "Chantier École",
      status: "scheduled",
      isImportant: false
    }
  ]

  const typeOptions = [
    { key: 'all', label: 'Tous les événements', color: 'default' },
    { key: 'course', label: 'Cours', color: 'primary' },
    { key: 'exam', label: 'Examens', color: 'danger' },
    { key: 'assignment', label: 'Devoirs', color: 'warning' },
    { key: 'video', label: 'Visioconférences', color: 'success' },
    { key: 'meeting', label: 'Réunions', color: 'secondary' }
  ]

  const getEventTypeConfig = (type: string) => {
    switch (type) {
      case 'course':
        return { color: 'primary', icon: BookOpen, label: 'Cours' }
      case 'exam':
        return { color: 'danger', icon: FileText, label: 'Examen' }
      case 'assignment':
        return { color: 'warning', icon: FileText, label: 'Devoir' }
      case 'video':
        return { color: 'success', icon: Video, label: 'Visio' }
      case 'meeting':
        return { color: 'secondary', icon: Users, label: 'Réunion' }
      default:
        return { color: 'default', icon: Calendar, label: 'Événement' }
    }
  }

  const filteredEvents = events.filter(event => 
    filterType === 'all' || event.type === filterType
  )

  const getEventsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return filteredEvents.filter(event => event.date === dateStr)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (time: string) => {
    return time
  }

  const openEventDetails = (event: CalendarEvent) => {
    setSelectedEvent(event)
    setIsEventModalOpen(true)
  }

  const generateCalendarDays = () => {
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const current = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      const dayEvents = getEventsForDate(current)
      days.push({
        date: new Date(current),
        events: dayEvents,
        isCurrentMonth: current.getMonth() === currentDate.getMonth(),
        isToday: current.toDateString() === new Date().toDateString(),
        isSelected: current.toDateString() === selectedDate.toDateString()
      })
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate)
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1)
    } else {
      newDate.setMonth(newDate.getMonth() + 1)
    }
    setCurrentDate(newDate)
  }

  const calendarDays = generateCalendarDays()
  const todayEvents = getEventsForDate(new Date())
  const upcomingEvents = filteredEvents.filter(event => {
    const eventDate = new Date(event.date)
    const today = new Date()
    return eventDate >= today
  }).slice(0, 5)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
      {/* Header moderne */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/student" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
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
                  Planning
                </h1>
                <p className="text-sm text-gray-600">Calendrier des cours et événements</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Recherche rapide */}
              <div className="hidden md:block">
                <Input
                  placeholder="Rechercher un événement..."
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
                      name="PM"
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                      size="sm"
                    />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-semibold">Pierre Martin</p>
                      <p className="text-xs text-gray-500">Étudiant BTP</p>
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
        {/* Contrôles du calendrier */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center space-x-4">
              <Button
                isIconOnly
                variant="bordered"
                onPress={() => navigateMonth('prev')}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <h2 className="text-2xl font-bold text-gray-900 min-w-[200px] text-center">
                {currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
              </h2>
              <Button
                isIconOnly
                variant="bordered"
                onPress={() => navigateMonth('next')}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Select
                placeholder="Filtrer par type"
                selectedKeys={[filterType]}
                onSelectionChange={(keys) => setFilterType(Array.from(keys)[0] as string)}
                className="min-w-[200px]"
                variant="bordered"
                startContent={<Filter className="w-4 h-4 text-gray-400" />}
              >
                {typeOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>
              <Button
                color="success"
                startContent={<Plus className="w-4 h-4" />}
                className="bg-gradient-to-r from-emerald-500 to-teal-500"
              >
                Ajouter événement
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Calendrier principal */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Calendrier</h3>
                  </div>
                </CardHeader>
                <CardBody>
                  {/* En-têtes des jours */}
                  <div className="grid grid-cols-7 gap-1 mb-4">
                    {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((day) => (
                      <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
                        {day}
                      </div>
                    ))}
                  </div>
                  
                  {/* Grille du calendrier */}
                  <div className="grid grid-cols-7 gap-1">
                    {calendarDays.map((day, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: index * 0.01 }}
                        className={`
                          min-h-[80px] p-2 border rounded-lg cursor-pointer transition-all duration-200
                          ${day.isCurrentMonth ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100'}
                          ${day.isToday ? 'ring-2 ring-emerald-500 bg-emerald-50' : ''}
                          ${day.isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : ''}
                          hover:bg-gray-100
                        `}
                        onClick={() => setSelectedDate(day.date)}
                      >
                        <div className={`
                          text-sm font-medium mb-1
                          ${day.isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}
                          ${day.isToday ? 'text-emerald-600 font-bold' : ''}
                        `}>
                          {day.date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {day.events.slice(0, 2).map((event) => {
                            const config = getEventTypeConfig(event.type)
                            return (
                              <div
                                key={event.id}
                                className={`
                                  text-xs px-1 py-0.5 rounded truncate cursor-pointer
                                  ${config.color === 'primary' ? 'bg-blue-100 text-blue-700' : ''}
                                  ${config.color === 'danger' ? 'bg-red-100 text-red-700' : ''}
                                  ${config.color === 'warning' ? 'bg-amber-100 text-amber-700' : ''}
                                  ${config.color === 'success' ? 'bg-green-100 text-green-700' : ''}
                                  ${config.color === 'secondary' ? 'bg-purple-100 text-purple-700' : ''}
                                  hover:opacity-80
                                `}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  openEventDetails(event)
                                }}
                              >
                                {event.title}
                              </div>
                            )
                          })}
                          {day.events.length > 2 && (
                            <div className="text-xs text-gray-500">
                              +{day.events.length - 2} autres
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Événements d'aujourd'hui */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Aujourd'hui</h3>
                  </div>
                </CardHeader>
                <CardBody>
                  {todayEvents.length > 0 ? (
                    <div className="space-y-3">
                      {todayEvents.map((event) => {
                        const config = getEventTypeConfig(event.type)
                        return (
                          <Card key={event.id} isPressable className="border-0 bg-gray-50/50 hover:bg-gray-100/50" onPress={() => openEventDetails(event)}>
                            <CardBody className="p-4">
                              <div className="flex items-start space-x-3">
                                <config.icon className="w-5 h-5 text-gray-600 mt-0.5" />
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium text-gray-900 truncate">{event.title}</p>
                                  <p className="text-sm text-gray-600 flex items-center">
                                    <Clock className="w-3 h-3 mr-1" />
                                    {formatTime(event.time)}
                                  </p>
                                  <Chip size="sm" color={config.color} variant="flat" className="mt-2">
                                    {config.label}
                                  </Chip>
                                </div>
                              </div>
                            </CardBody>
                          </Card>
                        )
                      })}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">Aucun événement aujourd'hui</p>
                  )}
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
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">À venir</h3>
                  </div>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => {
                      const config = getEventTypeConfig(event.type)
                      const eventDate = new Date(event.date)
                      return (
                        <Card key={event.id} isPressable className="border-0 bg-gray-50/50 hover:bg-gray-100/50" onPress={() => openEventDetails(event)}>
                          <CardBody className="p-4">
                            <div className="flex items-start space-x-3">
                              <div className="text-center min-w-[40px]">
                                <p className="text-xs font-medium text-gray-500 uppercase">
                                  {eventDate.toLocaleDateString('fr-FR', { month: 'short' })}
                                </p>
                                <p className="text-lg font-bold text-gray-900">{eventDate.getDate()}</p>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 truncate">{event.title}</p>
                                <p className="text-sm text-gray-600">{event.course}</p>
                                <div className="flex items-center space-x-2 mt-2">
                                  <Chip size="sm" color={config.color} variant="flat">
                                    {config.label}
                                  </Chip>
                                  {event.isImportant && (
                                    <Chip size="sm" color="danger" variant="flat">
                                      Important
                                    </Chip>
                                  )}
                                </div>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      )
                    })}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal Détails Événement */}
      <Modal 
        isOpen={isEventModalOpen} 
        onClose={() => setIsEventModalOpen(false)}
        size="3xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    {selectedEvent && (() => {
                      const config = getEventTypeConfig(selectedEvent.type)
                      return <config.icon className="w-5 h-5 text-white" />
                    })()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedEvent?.title}</h3>
                    <p className="text-sm text-gray-600">{selectedEvent?.course}</p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                {selectedEvent && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Date et heure</p>
                        <p className="text-lg font-semibold">
                          {formatDate(new Date(selectedEvent.date))}
                        </p>
                        <p className="text-gray-600">
                          {formatTime(selectedEvent.time)} 
                          {selectedEvent.duration > 0 && ` (${selectedEvent.duration} min)`}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Lieu</p>
                        <p className="text-lg font-semibold flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {selectedEvent.location}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Instructeur</p>
                        <p className="text-lg font-semibold">{selectedEvent.instructor}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">Type</p>
                        <Chip 
                          color={getEventTypeConfig(selectedEvent.type).color} 
                          variant="flat"
                        >
                          {getEventTypeConfig(selectedEvent.type).label}
                        </Chip>
                      </div>
                    </div>
                    
                    <Divider />
                    
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-2">Description</p>
                      <p className="text-gray-900">{selectedEvent.description}</p>
                    </div>
                    
                    {selectedEvent.isImportant && (
                      <>
                        <Divider />
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                          <div className="flex items-center space-x-2">
                            <Bell className="w-5 h-5 text-red-600" />
                            <p className="font-medium text-red-800">Événement important</p>
                          </div>
                          <p className="text-red-700 text-sm mt-1">
                            Cet événement nécessite votre attention particulière.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Fermer
                </Button>
                {selectedEvent?.type === 'video' && (
                  <Button 
                    color="success" 
                    startContent={<Video className="w-4 h-4" />}
                  >
                    Rejoindre
                  </Button>
                )}
                {selectedEvent?.type === 'assignment' && (
                  <Button 
                    color="primary" 
                    startContent={<FileText className="w-4 h-4" />}
                  >
                    Voir devoir
                  </Button>
                )}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}