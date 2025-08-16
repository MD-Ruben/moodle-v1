'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Search,
  Plus,
  Video,
  Calendar,
  Clock,
  Users,
  Settings,
  Eye,
  Edit,
  Trash2,
  Copy,
  Play,
  Filter,
  MapPin,
  Bell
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
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  Switch,
  Divider,
  Avatar,
  AvatarGroup
} from '@nextui-org/react'

interface VideoSession {
  id: number
  title: string
  description: string
  course: string
  instructor: string
  date: string
  time: string
  duration: number // minutes
  platform: 'zoom' | 'teams' | 'meet' | 'webex'
  meetingLink: string
  maxParticipants: number
  registeredParticipants: number
  status: 'scheduled' | 'live' | 'completed' | 'cancelled'
  isRecorded: boolean
  isPublic: boolean
  agenda: string[]
  participants: string[]
  requirements: string[]
}

export default function SchedulePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedSession, setSelectedSession] = useState<VideoSession | null>(null)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)

  const [newSession, setNewSession] = useState({
    title: '',
    description: '',
    course: '',
    date: '',
    time: '',
    duration: 60,
    platform: 'zoom' as const,
    maxParticipants: 30,
    isRecorded: true,
    isPublic: false,
    agenda: [''],
    requirements: ['']
  })

  // Mock data - sessions fictives
  const mockSessions: VideoSession[] = [
    {
      id: 1,
      title: 'Introduction aux Fondations Spéciales',
      description: 'Présentation des techniques de fondations profondes et leurs applications.',
      course: 'Gros Œuvre Fondamental',
      instructor: 'Marie Dubois',
      date: '2024-01-30',
      time: '14:00',
      duration: 90,
      platform: 'zoom',
      meetingLink: 'https://zoom.us/j/123456789',
      maxParticipants: 30,
      registeredParticipants: 25,
      status: 'scheduled',
      isRecorded: true,
      isPublic: false,
      agenda: ['Introduction aux fondations', 'Types de fondations profondes', 'Cas pratiques', 'Questions/Réponses'],
      participants: ['Pierre Martin', 'Sophie Bernard', 'Jean Leroy', 'Alice Moreau'],
      requirements: ['Avoir suivi le module 3', 'Préparer les documents de cas d\'étude']
    },
    {
      id: 2,
      title: 'Atelier Pratique : Utilisation des EPI',
      description: 'Session interactive sur le bon usage des équipements de protection individuelle.',
      course: 'Sécurité Chantier',
      instructor: 'Pierre Martin',
      date: '2024-01-28',
      time: '10:00',
      duration: 60,
      platform: 'teams',
      meetingLink: 'https://teams.microsoft.com/l/meetup-join/123',
      maxParticipants: 20,
      registeredParticipants: 18,
      status: 'live',
      isRecorded: true,
      isPublic: true,
      agenda: ['Présentation des EPI', 'Démonstration pratique', 'Quiz interactif'],
      participants: ['Marie Dubois', 'Sophie Bernard', 'Lucas Moreau'],
      requirements: ['Caméra activée obligatoire', 'Avoir ses EPI à portée de main']
    },
    {
      id: 3,
      title: 'Webinaire : Nouvelles Normes 2024',
      description: 'Présentation des nouvelles réglementations en vigueur dans le BTP.',
      course: 'Réglementation',
      instructor: 'Sophie Bernard',
      date: '2024-01-25',
      time: '16:00',
      duration: 120,
      platform: 'meet',
      meetingLink: 'https://meet.google.com/abc-defg-hij',
      maxParticipants: 50,
      registeredParticipants: 42,
      status: 'completed',
      isRecorded: true,
      isPublic: true,
      agenda: ['Évolutions réglementaires', 'Impact sur les pratiques', 'Calendrier de mise en œuvre'],
      participants: ['Marie Dubois', 'Pierre Martin', 'Jean Leroy'],
      requirements: ['Aucun prérequis']
    },
    {
      id: 4,
      title: 'Session Q&A - Projet Final',
      description: 'Session de questions/réponses pour le projet de fin de formation.',
      course: 'Management Projet',
      instructor: 'Jean Leroy',
      date: '2024-02-02',
      time: '15:30',
      duration: 45,
      platform: 'zoom',
      meetingLink: 'https://zoom.us/j/987654321',
      maxParticipants: 25,
      registeredParticipants: 12,
      status: 'scheduled',
      isRecorded: false,
      isPublic: false,
      agenda: ['Questions sur le projet', 'Conseils méthodologiques', 'Planning de soutenance'],
      participants: ['Marie Dubois', 'Pierre Martin'],
      requirements: ['Avoir commencé son projet final']
    }
  ]

  const platforms = [
    { key: 'zoom', label: 'Zoom', color: 'primary', icon: '📹' },
    { key: 'teams', label: 'Microsoft Teams', color: 'secondary', icon: '👥' },
    { key: 'meet', label: 'Google Meet', color: 'success', icon: '📱' },
    { key: 'webex', label: 'Cisco Webex', color: 'warning', icon: '💻' }
  ]

  const filterOptions = [
    { key: 'all', label: 'Toutes les sessions' },
    { key: 'scheduled', label: 'Programmées' },
    { key: 'live', label: 'En cours' },
    { key: 'completed', label: 'Terminées' },
    { key: 'cancelled', label: 'Annulées' }
  ]

  const filteredSessions = mockSessions.filter(session => {
    const matchesSearch = 
      session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' || session.status === selectedFilter
    
    return matchesSearch && matchesFilter
  })

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'scheduled':
        return { color: 'primary', label: 'Programmée', icon: Calendar }
      case 'live':
        return { color: 'success', label: 'En cours', icon: Play }
      case 'completed':
        return { color: 'default', label: 'Terminée', icon: Eye }
      case 'cancelled':
        return { color: 'danger', label: 'Annulée', icon: Trash2 }
      default:
        return { color: 'default', label: status, icon: Video }
    }
  }

  const getPlatformConfig = (platform: string) => {
    return platforms.find(p => p.key === platform) || platforms[0]
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (time: string) => {
    return time
  }

  const isSessionToday = (date: string) => {
    const sessionDate = new Date(date).toDateString()
    const today = new Date().toDateString()
    return sessionDate === today
  }

  const getSessionProgress = (registered: number, max: number) => {
    return (registered / max) * 100
  }

  const openSessionDetails = (session: VideoSession) => {
    setSelectedSession(session)
    setIsDetailsModalOpen(true)
  }

  const createSession = () => {
    // Simulation de création
    console.log('Creating session:', newSession)
    setIsCreateModalOpen(false)
    // Reset form
    setNewSession({
      title: '',
      description: '',
      course: '',
      date: '',
      time: '',
      duration: 60,
      platform: 'zoom',
      maxParticipants: 30,
      isRecorded: true,
      isPublic: false,
      agenda: [''],
      requirements: ['']
    })
  }

  const addAgendaItem = () => {
    setNewSession(prev => ({
      ...prev,
      agenda: [...prev.agenda, '']
    }))
  }

  const updateAgendaItem = (index: number, value: string) => {
    setNewSession(prev => ({
      ...prev,
      agenda: prev.agenda.map((item, i) => i === index ? value : item)
    }))
  }

  const removeAgendaItem = (index: number) => {
    if (newSession.agenda.length > 1) {
      setNewSession(prev => ({
        ...prev,
        agenda: prev.agenda.filter((_, i) => i !== index)
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/student" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-green-700">Visioconférences</h1>
                <p className="text-sm font-semibold text-gray-600">Planning des sessions</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                color="success" 
                onPress={() => setIsCreateModalOpen(true)}
                startContent={<Plus className="w-4 h-4" />}
              >
                Planifier session
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                <Input
                  type="text"
                  placeholder="Rechercher une session..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                  variant="bordered"
                  size="lg"
                  classNames={{
                    input: "bg-white pl-12",
                    inputWrapper: "bg-white border-gray-300 shadow-sm hover:border-green-400 data-[hover=true]:border-green-400 group-data-[focus=true]:border-green-500"
                  }}
                />
              </div>

              {/* Filter */}
              <Select
                placeholder="Filtrer"
                selectedKeys={[selectedFilter]}
                onSelectionChange={(keys) => setSelectedFilter(Array.from(keys)[0] as string)}
                className="min-w-[200px]"
                variant="bordered"
                startContent={<Filter className="w-4 h-4 text-gray-400" />}
              >
                {filterOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardBody className="text-center p-4">
              <Calendar className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSessions.filter(s => s.status === 'scheduled').length}</div>
              <div className="text-sm opacity-90">Programmées</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="text-center p-4">
              <Play className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSessions.filter(s => s.status === 'live').length}</div>
              <div className="text-sm opacity-90">En cours</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardBody className="text-center p-4">
              <Users className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">
                {mockSessions.reduce((acc, s) => acc + s.registeredParticipants, 0)}
              </div>
              <div className="text-sm opacity-90">Participants</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardBody className="text-center p-4">
              <Video className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSessions.filter(s => s.status === 'completed').length}</div>
              <div className="text-sm opacity-90">Terminées</div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Sessions List */}
        <div className="space-y-6">
          {filteredSessions.map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className={`overflow-hidden ${isSessionToday(session.date) ? 'ring-2 ring-green-500 bg-green-50/30' : ''}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold ${
                        session.status === 'scheduled' ? 'bg-blue-500' :
                        session.status === 'live' ? 'bg-green-500' :
                        session.status === 'completed' ? 'bg-gray-500' :
                        'bg-red-500'
                      }`}>
                        {getPlatformConfig(session.platform).icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{session.title}</h3>
                        <p className="text-gray-600">{session.course} • {session.instructor}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Chip 
                        size="sm" 
                        color={getStatusConfig(session.status).color}
                        variant="flat"
                      >
                        {getStatusConfig(session.status).label}
                      </Chip>
                      <Chip 
                        size="sm" 
                        color={getPlatformConfig(session.platform).color}
                        variant="bordered"
                      >
                        {getPlatformConfig(session.platform).label}
                      </Chip>
                    </div>
                  </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                  <p className="text-gray-600 mb-4">{session.description}</p>
                  
                  {/* Session Info Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-sm">Date</div>
                        <div className={`text-sm ${isSessionToday(session.date) ? 'text-green-600 font-semibold' : 'text-gray-600'}`}>
                          {formatDate(session.date)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-sm">Heure</div>
                        <div className="text-gray-600 text-sm">{formatTime(session.time)}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Users className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-sm">Participants</div>
                        <div className="text-gray-600 text-sm">
                          {session.registeredParticipants}/{session.maxParticipants}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium text-sm">Durée</div>
                        <div className="text-gray-600 text-sm">{session.duration} min</div>
                      </div>
                    </div>
                  </div>

                  {/* Participation Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Inscriptions</span>
                      <span className="font-semibold">
                        {session.registeredParticipants}/{session.maxParticipants}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 bg-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${getSessionProgress(session.registeredParticipants, session.maxParticipants)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Participants Avatars */}
                  {session.participants.length > 0 && (
                    <div className="mb-4">
                      <div className="text-sm font-medium mb-2">Intervenants</div>
                      <AvatarGroup isBordered max={5}>
                        {session.participants.map((participant, pIndex) => (
                          <Avatar
                            key={pIndex}
                            name={participant.split(' ').map(n => n[0]).join('')}
                            className="bg-green-600 text-white"
                            size="sm"
                          />
                        ))}
                      </AvatarGroup>
                    </div>
                  )}

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {session.isRecorded && (
                      <Chip size="sm" variant="bordered" startContent="🎥">Enregistré</Chip>
                    )}
                    {session.isPublic && (
                      <Chip size="sm" variant="bordered" startContent="🌐">Public</Chip>
                    )}
                    {isSessionToday(session.date) && (
                      <Chip size="sm" color="success" variant="flat" startContent="📅">Aujourd'hui</Chip>
                    )}
                  </div>

                  <Divider className="my-4" />

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    {session.status === 'live' && (
                      <Link href={`/videoconference/live/${session.id}`}>
                        <Button
                          color="success"
                          startContent={<Play className="w-4 h-4" />}
                        >
                          Rejoindre
                        </Button>
                      </Link>
                    )}
                    
                    {session.status === 'scheduled' && (
                      <Button
                        color="primary"
                        variant="bordered"
                        startContent={<Bell className="w-4 h-4" />}
                      >
                        Rappel
                      </Button>
                    )}
                    
                    <Button
                      variant="bordered"
                      onPress={() => openSessionDetails(session)}
                      startContent={<Eye className="w-4 h-4" />}
                    >
                      Détails
                    </Button>
                    
                    <Button
                      variant="bordered"
                      startContent={<Copy className="w-4 h-4" />}
                    >
                      Lien
                    </Button>
                    
                    {session.status === 'completed' && (
                      <Link href={`/videoconference/replay/${session.id}`}>
                        <Button
                          variant="bordered"
                          startContent={<Video className="w-4 h-4" />}
                        >
                          Replay
                        </Button>
                      </Link>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSessions.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Video className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune session trouvée</h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou planifiez une nouvelle session.
            </p>
            <Button 
              color="success" 
              onPress={() => setIsCreateModalOpen(true)}
              startContent={<Plus className="w-4 h-4" />}
            >
              Planifier une session
            </Button>
          </motion.div>
        )}
      </div>

      {/* Create Session Modal */}
      <Modal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-bold">Planifier une nouvelle session</h3>
              </ModalHeader>
              
              <ModalBody>
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Input
                      label="Titre de la session"
                      placeholder="Ex: Introduction aux fondations"
                      value={newSession.title}
                      onChange={(e) => setNewSession(prev => ({ ...prev, title: e.target.value }))}
                      isRequired
                    />
                    
                    <Select
                      label="Cours associé"
                      placeholder="Sélectionner un cours"
                      selectedKeys={newSession.course ? [newSession.course] : []}
                      onSelectionChange={(keys) => {
                        const course = Array.from(keys)[0] as string
                        setNewSession(prev => ({ ...prev, course }))
                      }}
                    >
                      <SelectItem key="gros-oeuvre" value="gros-oeuvre">Gros Œuvre Fondamental</SelectItem>
                      <SelectItem key="securite" value="securite">Sécurité Chantier</SelectItem>
                      <SelectItem key="management" value="management">Management Projet</SelectItem>
                      <SelectItem key="electricite" value="electricite">Second Œuvre Électricité</SelectItem>
                    </Select>
                  </div>

                  <Textarea
                    label="Description"
                    placeholder="Décrivez le contenu de la session..."
                    value={newSession.description}
                    onChange={(e) => setNewSession(prev => ({ ...prev, description: e.target.value }))}
                    minRows={3}
                  />

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                      type="date"
                      label="Date"
                      value={newSession.date}
                      onChange={(e) => setNewSession(prev => ({ ...prev, date: e.target.value }))}
                      isRequired
                    />
                    
                    <Input
                      type="time"
                      label="Heure"
                      value={newSession.time}
                      onChange={(e) => setNewSession(prev => ({ ...prev, time: e.target.value }))}
                      isRequired
                    />
                    
                    <Input
                      type="number"
                      label="Durée (minutes)"
                      value={newSession.duration.toString()}
                      onChange={(e) => setNewSession(prev => ({ ...prev, duration: parseInt(e.target.value) || 60 }))}
                      min={15}
                      max={300}
                    />
                  </div>

                  {/* Platform & Settings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Plateforme"
                      selectedKeys={[newSession.platform]}
                      onSelectionChange={(keys) => {
                        const platform = Array.from(keys)[0] as 'zoom' | 'teams' | 'meet' | 'webex'
                        setNewSession(prev => ({ ...prev, platform }))
                      }}
                    >
                      {platforms.map((platform) => (
                        <SelectItem key={platform.key} value={platform.key}>
                          {platform.icon} {platform.label}
                        </SelectItem>
                      ))}
                    </Select>
                    
                    <Input
                      type="number"
                      label="Participants max"
                      value={newSession.maxParticipants.toString()}
                      onChange={(e) => setNewSession(prev => ({ ...prev, maxParticipants: parseInt(e.target.value) || 30 }))}
                      min={1}
                      max={500}
                    />
                  </div>

                  {/* Options */}
                  <div className="flex flex-col space-y-4">
                    <Switch
                      isSelected={newSession.isRecorded}
                      onValueChange={(value) => setNewSession(prev => ({ ...prev, isRecorded: value }))}
                    >
                      Enregistrer la session
                    </Switch>
                    
                    <Switch
                      isSelected={newSession.isPublic}
                      onValueChange={(value) => setNewSession(prev => ({ ...prev, isPublic: value }))}
                    >
                      Session publique
                    </Switch>
                  </div>

                  {/* Agenda */}
                  <div>
                    <label className="block font-medium mb-2">Ordre du jour</label>
                    <div className="space-y-2">
                      {newSession.agenda.map((item, index) => (
                        <div key={index} className="flex space-x-2">
                          <Input
                            placeholder={`Point ${index + 1}`}
                            value={item}
                            onChange={(e) => updateAgendaItem(index, e.target.value)}
                            className="flex-1"
                          />
                          {newSession.agenda.length > 1 && (
                            <Button
                              isIconOnly
                              color="danger"
                              variant="light"
                              onPress={() => removeAgendaItem(index)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        variant="bordered"
                        onPress={addAgendaItem}
                        startContent={<Plus className="w-4 h-4" />}
                        className="w-fit"
                      >
                        Ajouter un point
                      </Button>
                    </div>
                  </div>
                </div>
              </ModalBody>
              
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Annuler
                </Button>
                <Button 
                  color="success" 
                  onPress={createSession}
                  isDisabled={!newSession.title || !newSession.date || !newSession.time}
                >
                  Planifier la session
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Session Details Modal */}
      <Modal 
        isOpen={isDetailsModalOpen} 
        onClose={() => setIsDetailsModalOpen(false)}
        size="3xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-bold">{selectedSession?.title}</h3>
              </ModalHeader>
              
              <ModalBody>
                {selectedSession && (
                  <div className="space-y-6">
                    {/* Session Info */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600 mb-2">{selectedSession.description}</p>
                      <div className="text-sm text-gray-500">
                        {selectedSession.course} • {selectedSession.instructor}
                      </div>
                    </div>

                    {/* Agenda */}
                    {selectedSession.agenda.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Ordre du jour</h4>
                        <ul className="space-y-1">
                          {selectedSession.agenda.map((item, index) => (
                            <li key={index} className="flex items-center space-x-2 text-sm">
                              <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                                {index + 1}
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Requirements */}
                    {selectedSession.requirements.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-2">Prérequis</h4>
                        <ul className="space-y-1 text-sm">
                          {selectedSession.requirements.map((req, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <span className="text-green-500 mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Meeting Link */}
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Lien de connexion</h4>
                      <div className="flex items-center space-x-2">
                        <code className="flex-1 bg-white p-2 rounded text-sm border">
                          {selectedSession.meetingLink}
                        </code>
                        <Button size="sm" variant="bordered" startContent={<Copy className="w-3 h-3" />}>
                          Copier
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </ModalBody>
              
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Fermer
                </Button>
                {selectedSession?.status === 'live' && (
                  <Link href={`/videoconference/live/${selectedSession.id}`}>
                    <Button color="success" startContent={<Play className="w-4 h-4" />}>
                      Rejoindre
                    </Button>
                  </Link>
                )}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}