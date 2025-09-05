'use client'

import { useState, useEffect } from 'react'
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
  Bell,
  Sparkles,
  X
} from 'lucide-react'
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

interface VideoSession {
  id: number
  title: string
  description: string
  course: string
  instructor: string
  date: string
  time: string
  duration: number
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
  const [sessions, setSessions] = useState<VideoSession[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState({
    scheduled: 0,
    live: 0,
    completed: 0,
    total_participants: 0
  })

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

  // Récupération des données
  useEffect(() => {
    const loadSessions = async () => {
      setIsLoading(true)
      try {
        // Stats vidéoconférences
        const statsResponse = await fetch('/api/videoconference/stats')
        const statsData = await statsResponse.json()
        if (statsData.stats) {
          setStats(statsData.stats)
        }

        // Sessions
        const sessionsResponse = await fetch('/api/videoconference/sessions')
        const sessionsData = await sessionsResponse.json()
        setSessions(sessionsData || [])
      } catch (error) {
        console.error('Erreur lors du chargement des sessions:', error)
        setSessions([])
      } finally {
        setIsLoading(false)
      }
    }

    loadSessions()
  }, [])

  const platforms = [
    { value: 'zoom', label: 'Zoom' },
    { value: 'teams', label: 'Microsoft Teams' },
    { value: 'meet', label: 'Google Meet' },
    { value: 'webex', label: 'Cisco Webex' }
  ]

  const filterOptions = [
    { value: 'all', label: 'Toutes les sessions' },
    { value: 'scheduled', label: 'Programmées' },
    { value: 'live', label: 'En cours' },
    { value: 'completed', label: 'Terminées' },
    { value: 'cancelled', label: 'Annulées' }
  ]

  const courseOptions = [
    { value: 'gros-oeuvre', label: 'Gros Œuvre Fondamental' },
    { value: 'securite', label: 'Sécurité Chantier' },
    { value: 'management', label: 'Management Projet' },
    { value: 'electricite', label: 'Second Œuvre Électricité' }
  ]

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = 
      session.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.course?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      session.instructor?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' || session.status === selectedFilter
    
    return matchesSearch && matchesFilter
  })

  const statsData = [
    {
      title: "Sessions Programmées",
      value: stats.scheduled,
      trend: 'up' as const,
      change: '+2 cette semaine',
      color: 'blue' as const,
      icon: Calendar,
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "En Cours",  
      value: stats.live,
      trend: 'up' as const,
      change: 'Actuellement actives',
      color: 'green' as const,
      icon: Play,
      bgGradient: "from-green-50 to-green-100"
    },
    {
      title: "Terminées",
      value: stats.completed,
      trend: 'up' as const, 
      change: '+5 ce mois',
      color: 'purple' as const,
      icon: Eye,
      bgGradient: "from-purple-50 to-purple-100"
    },
    {
      title: "Total Participants",
      value: stats.total_participants,
      trend: 'up' as const,
      change: '+12 inscrits',
      color: 'orange' as const,
      icon: Users,
      bgGradient: "from-orange-50 to-orange-100"
    }
  ]

  const createSession = async () => {
    try {
      const response = await fetch('/api/videoconference/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSession)
      })
      
      if (response.ok) {
        console.log('Session créée avec succès')
        setIsCreateModalOpen(false)
        // Recharger les sessions
        // loadSessions()
      }
      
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
    } catch (error) {
      console.error('Erreur lors de la création de la session:', error)
    }
  }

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
              <Link href="/dashboard/teacher" className="p-2 hover:bg-white/10 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-blue-300" />
              </Link>
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  KLASSCI Visio
                </h1>
                <p className="text-blue-200 text-sm">Planification Vidéoconférence</p>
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
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">KV</span>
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
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Visioconférences KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Planifiez et gérez vos sessions de formation à distance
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
                  onClick={() => setIsCreateModalOpen(true)}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Planifier session
                </LiquidGlassButton>
                <LiquidGlassButton variant="secondary">
                  <Settings className="w-5 h-5 mr-2" />
                  Paramètres
                </LiquidGlassButton>
                <LiquidGlassButton variant="secondary">
                  <Calendar className="w-5 h-5 mr-2" />
                  Planning
                </LiquidGlassButton>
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

        {/* Filtres Liquid Glass */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-8"
        >
          <LiquidGlassCard variant="default">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
                {/* Search */}
                <div className="flex-1">
                  <LiquidGlassInput
                    placeholder="Rechercher une session..."
                    icon={<Search className="w-5 h-5" />}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Filter */}
                <div className="min-w-[200px]">
                  <LiquidGlassSelect
                    placeholder="Filtrer par statut"
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    options={filterOptions}
                    icon={<Filter className="w-5 h-5" />}
                  />
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </motion.div>

        {/* Résultats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-6"
        >
          <p className="text-blue-200 font-medium">
            <span className="font-bold">{filteredSessions.length}</span> session{filteredSessions.length > 1 ? 's' : ''} trouvée{filteredSessions.length > 1 ? 's' : ''}
            {searchTerm && <span> pour "{searchTerm}"</span>}
          </p>
        </motion.div>

        {/* Sessions List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sessions */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <Video className="w-6 h-6 text-purple-400" />
                    Sessions Programmées
                  </h3>
                  <LiquidGlassButton variant="secondary" size="sm">
                    <span>Voir toutes</span>
                    <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
                  </LiquidGlassButton>
                </div>
                <div className="space-y-4">
                  {isLoading ? (
                    <div className="text-center py-8">
                      <div className="w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-blue-200">Chargement des sessions...</p>
                    </div>
                  ) : filteredSessions.length === 0 ? (
                    <div className="text-center py-6">
                      <Video className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucune session programmée</p>
                      <p className="text-sm text-blue-200">Planifiez votre première session de visioconférence</p>
                      <div className="mt-4">
                        <LiquidGlassButton
                          variant="primary"
                          onClick={() => setIsCreateModalOpen(true)}
                        >
                          <Plus className="w-4 h-4 mr-2" />
                          Planifier session
                        </LiquidGlassButton>
                      </div>
                    </div>
                  ) : (
                    filteredSessions.slice(0, 4).map((session, index) => (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 + (index * 0.1) }}
                        className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
                              <Video className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{session.title}</h4>
                              <p className="text-sm text-blue-200">{session.course}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              session.status === 'scheduled' ? 'bg-blue-500/20 text-blue-300' :
                              session.status === 'live' ? 'bg-green-500/20 text-green-300' :
                              session.status === 'completed' ? 'bg-purple-500/20 text-purple-300' :
                              'bg-red-500/20 text-red-300'
                            }`}>
                              {session.status === 'scheduled' ? 'Programmée' :
                               session.status === 'live' ? 'En cours' :
                               session.status === 'completed' ? 'Terminée' : 'Annulée'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-blue-200 mb-3">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{session.date}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{session.time}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{session.registeredParticipants}/{session.maxParticipants}</span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {session.status === 'live' && (
                              <Link href={`/videoconference/live/${session.id}`}>
                                <button className="p-2 bg-green-500/20 text-green-300 rounded-lg hover:bg-green-500/30 transition-colors">
                                  <Play className="w-4 h-4" />
                                </button>
                              </Link>
                            )}
                            <button 
                              onClick={() => {
                                setSelectedSession(session)
                                setIsDetailsModalOpen(true)
                              }}
                              className="p-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-2 bg-gray-500/20 text-gray-300 rounded-lg hover:bg-gray-500/30 transition-colors">
                              <Copy className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="text-sm text-blue-200">
                          <p>{session.description}</p>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>

          {/* Sidebar - Plateformes et actions */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <Settings className="w-6 h-6 text-purple-400" />
                    Actions Rapides
                  </h3>
                </div>
                <div className="space-y-4">
                  {/* Actions rapides */}
                  <div className="space-y-3">
                    <LiquidGlassButton 
                      variant="primary" 
                      className="w-full"
                      onClick={() => setIsCreateModalOpen(true)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Planifier session
                    </LiquidGlassButton>
                    <LiquidGlassButton variant="secondary" className="w-full">
                      <Calendar className="w-4 h-4 mr-2" />
                      Voir planning
                    </LiquidGlassButton>
                    <LiquidGlassButton variant="secondary" className="w-full">
                      <Settings className="w-4 h-4 mr-2" />
                      Paramètres
                    </LiquidGlassButton>
                  </div>
                  
                  {/* Plateformes */}
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-lg font-bold text-white mb-4">Plateformes Disponibles</h4>
                    <div className="space-y-2">
                      {platforms.map((platform, index) => (
                        <motion.div
                          key={platform.value}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.9 + (index * 0.1) }}
                          className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all duration-300"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-blue-200">{platform.label}</span>
                            <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
                              <Video className="w-4 h-4 text-purple-400" />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Simple Modal pour création rapide */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCreateModalOpen(false)}></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-2xl"
          >
            <LiquidGlassCard variant="default">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">Planifier une Session</h2>
                <p className="text-blue-200">Créez une nouvelle session de visioconférence</p>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <LiquidGlassInput
                    label="Titre de la session"
                    placeholder="Ex: Introduction aux fondations"
                    value={newSession.title}
                    onChange={(e) => setNewSession(prev => ({ ...prev, title: e.target.value }))}
                    icon={<Video className="w-5 h-5" />}
                  />
                  
                  <LiquidGlassSelect
                    label="Cours associé"
                    placeholder="Sélectionner un cours"
                    value={newSession.course}
                    onChange={(e) => setNewSession(prev => ({ ...prev, course: e.target.value }))}
                    options={courseOptions}
                    icon={<Calendar className="w-5 h-5" />}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <LiquidGlassInput
                    label="Date"
                    type="date"
                    value={newSession.date}
                    onChange={(e) => setNewSession(prev => ({ ...prev, date: e.target.value }))}
                    icon={<Calendar className="w-5 h-5" />}
                  />
                  
                  <LiquidGlassInput
                    label="Heure"
                    type="time"
                    value={newSession.time}
                    onChange={(e) => setNewSession(prev => ({ ...prev, time: e.target.value }))}
                    icon={<Clock className="w-5 h-5" />}
                  />
                  
                  <LiquidGlassSelect
                    label="Plateforme"
                    value={newSession.platform}
                    onChange={(e) => setNewSession(prev => ({ ...prev, platform: e.target.value as any }))}
                    options={platforms}
                    icon={<Video className="w-5 h-5" />}
                  />
                </div>
              </div>
              
              <div className="flex space-x-4 mt-8">
                <LiquidGlassButton
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setIsCreateModalOpen(false)}
                >
                  Annuler
                </LiquidGlassButton>
                <LiquidGlassButton
                  variant="primary"
                  className="flex-1"
                  onClick={createSession}
                  disabled={!newSession.title || !newSession.date || !newSession.time}
                >
                  Planifier
                </LiquidGlassButton>
              </div>
            </LiquidGlassCard>
          </motion.div>
        </div>
      )}
    </LiquidGlassBackground>
  )
}