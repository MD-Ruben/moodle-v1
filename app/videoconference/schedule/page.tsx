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
  KlassciCard,
  KlassciModal,
  KlassciInputField,
  KlassciSelectField,
  KlassciTextareaField,
  KlassciButton
} from '@/components/ui'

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

  // Simule le chargement des données depuis l'API
  useEffect(() => {
    const loadSessions = async () => {
      setIsLoading(true)
      try {
        // Ici on ferait un appel API : const response = await fetch('/api/videoconferences')
        // const data = await response.json()
        // setSessions(data.sessions || [])
        
        // Pour l'instant, on initialise avec un tableau vide (pas de mock)
        setSessions([])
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
        return { color: 'text-[#0453cb]', bg: 'bg-[#0453cb]/10', label: 'Programmée' }
      case 'live':
        return { color: 'text-[#10b981]', bg: 'bg-[#10b981]/10', label: 'En cours' }
      case 'completed':
        return { color: 'text-[#6b7280]', bg: 'bg-[#6b7280]/10', label: 'Terminée' }
      case 'cancelled':
        return { color: 'text-[#ef4444]', bg: 'bg-[#ef4444]/10', label: 'Annulée' }
      default:
        return { color: 'text-[#6b7280]', bg: 'bg-[#6b7280]/10', label: status }
    }
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const createSession = async () => {
    try {
      // Ici on ferait l'appel API pour créer la session
      // const response = await fetch('/api/videoconferences', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newSession)
      // })
      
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
      
      // Recharger la liste des sessions
      // loadSessions()
    } catch (error) {
      console.error('Erreur lors de la création de la session:', error)
    }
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
    <div className="min-h-screen bg-[#f1f5f9]">
      {/* Navigation Header */}
      <div className="bg-[#ffffff] border-b border-[#0453cb]/10 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-4">
                <Link href="/dashboard/teacher">
                  <button className="p-2 hover:bg-[#0453cb]/5 rounded-xl transition-colors duration-300">
                    <ArrowLeft className="w-6 h-6 text-[#6b7280]" />
                  </button>
                </Link>
                <div>
                  <h1 className="text-4xl font-black text-[#111827] mb-1 flex items-center gap-3">
                    <Video className="w-8 h-8 text-[#0453cb]" />
                    Visioconférences KLASSCI
                  </h1>
                  <p className="text-lg text-[#6b7280] font-medium">
                    Planifiez et gérez vos sessions de formation à distance
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3 lg:flex-shrink-0">
              <KlassciButton
                variant="primary"
                startContent={<Plus className="w-4 h-4" />}
                onClick={() => setIsCreateModalOpen(true)}
              >
                Planifier session
              </KlassciButton>
              <KlassciButton
                variant="secondary"
                startContent={<Settings className="w-4 h-4" />}
              >
                Paramètres
              </KlassciButton>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <KlassciCard
            title="Recherche et Filtres"
            icon={<Search className="w-5 h-5" />}
          >
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <KlassciInputField
                  label="Rechercher une session"
                  type="text"
                  placeholder="Titre, cours, instructeur..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  startContent={<Search className="w-4 h-4" />}
                />
              </div>
              
              <div className="min-w-[200px]">
                <KlassciSelectField
                  label="Filtrer par statut"
                  placeholder="Tous les statuts"
                  value={selectedFilter}
                  onChange={(value) => setSelectedFilter(value)}
                  options={filterOptions}
                />
              </div>
            </div>
          </KlassciCard>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="w-8 h-8" />
              <span className="text-2xl font-black">
                {sessions.filter(s => s.status === 'scheduled').length}
              </span>
            </div>
            <div className="text-sm opacity-90 font-medium">Programmées</div>
          </div>
          
          <div className="bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Play className="w-8 h-8" />
              <span className="text-2xl font-black">
                {sessions.filter(s => s.status === 'live').length}
              </span>
            </div>
            <div className="text-sm opacity-90 font-medium">En cours</div>
          </div>
          
          <div className="bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8" />
              <span className="text-2xl font-black">
                {sessions.reduce((acc, s) => acc + s.registeredParticipants, 0)}
              </span>
            </div>
            <div className="text-sm opacity-90 font-medium">Participants</div>
          </div>
          
          <div className="bg-gradient-to-r from-[#06b6d4] to-[#0891b2] rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <Eye className="w-8 h-8" />
              <span className="text-2xl font-black">
                {sessions.filter(s => s.status === 'completed').length}
              </span>
            </div>
            <div className="text-sm opacity-90 font-medium">Terminées</div>
          </div>
        </motion.div>

        {/* Sessions List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 border-4 border-[#0453cb] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[#6b7280] font-medium">Chargement des sessions...</p>
          </div>
        ) : filteredSessions.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <KlassciCard>
              <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-[#0453cb]/10 rounded-full flex items-center justify-center mb-6">
                  <Video className="w-12 h-12 text-[#0453cb]" />
                </div>
                <h3 className="text-2xl font-bold text-[#111827] mb-4">
                  {sessions.length === 0 ? 'Aucune session planifiée' : 'Aucune session trouvée'}
                </h3>
                <p className="text-[#6b7280] mb-8 max-w-md font-medium">
                  {sessions.length === 0 
                    ? 'Commencez par planifier votre première session de visioconférence pour vos étudiants.' 
                    : 'Essayez de modifier vos critères de recherche ou planifiez une nouvelle session.'
                  }
                </p>
                <KlassciButton
                  variant="primary"
                  startContent={<Plus className="w-4 h-4" />}
                  onClick={() => setIsCreateModalOpen(true)}
                >
                  Planifier une session
                </KlassciButton>
              </div>
            </KlassciCard>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {filteredSessions.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <KlassciCard>
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-2xl flex items-center justify-center">
                          <Video className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-[#111827] mb-1">{session.title}</h3>
                          <p className="text-[#6b7280] font-medium">{session.course} • {session.instructor}</p>
                        </div>
                      </div>
                      
                      <p className="text-[#6b7280] mb-6 font-medium">{session.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-[#0453cb]" />
                          <div>
                            <div className="font-semibold text-sm text-[#111827]">Date</div>
                            <div className="text-sm text-[#6b7280]">{formatDate(session.date)}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-[#0453cb]" />
                          <div>
                            <div className="font-semibold text-sm text-[#111827]">Heure</div>
                            <div className="text-sm text-[#6b7280]">{session.time}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Users className="w-5 h-5 text-[#0453cb]" />
                          <div>
                            <div className="font-semibold text-sm text-[#111827]">Participants</div>
                            <div className="text-sm text-[#6b7280]">
                              {session.registeredParticipants}/{session.maxParticipants}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <Clock className="w-5 h-5 text-[#0453cb]" />
                          <div>
                            <div className="font-semibold text-sm text-[#111827]">Durée</div>
                            <div className="text-sm text-[#6b7280]">{session.duration} min</div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <div className={`px-3 py-1 rounded-full ${getStatusConfig(session.status).bg} ${getStatusConfig(session.status).color} font-semibold text-sm`}>
                          {getStatusConfig(session.status).label}
                        </div>
                        <div className="px-3 py-1 rounded-full bg-[#0453cb]/10 text-[#0453cb] font-semibold text-sm">
                          {platforms.find(p => p.value === session.platform)?.label}
                        </div>
                        {session.isRecorded && (
                          <div className="px-3 py-1 rounded-full bg-[#10b981]/10 text-[#10b981] font-semibold text-sm">
                            Enregistré
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 lg:flex-shrink-0">
                      {session.status === 'live' && (
                        <Link href={`/videoconference/live/${session.id}`}>
                          <KlassciButton
                            variant="success"
                            startContent={<Play className="w-4 h-4" />}
                          >
                            Rejoindre
                          </KlassciButton>
                        </Link>
                      )}
                      
                      <KlassciButton
                        variant="secondary"
                        startContent={<Eye className="w-4 h-4" />}
                        onClick={() => {
                          setSelectedSession(session)
                          setIsDetailsModalOpen(true)
                        }}
                      >
                        Détails
                      </KlassciButton>
                      
                      <KlassciButton
                        variant="secondary"
                        startContent={<Copy className="w-4 h-4" />}
                      >
                        Lien
                      </KlassciButton>
                    </div>
                  </div>
                </KlassciCard>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Create Session Modal */}
      <KlassciModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Planifier une nouvelle session"
        subtitle="Créez une session de visioconférence pour vos étudiants"
        variant="form"
        size="lg"
        icon={<Plus className="w-5 h-5" />}
        actions={[
          {
            label: "Annuler",
            variant: "secondary",
            onClick: () => setIsCreateModalOpen(false)
          },
          {
            label: "Planifier",
            variant: "primary",
            onClick: createSession,
            disabled: !newSession.title || !newSession.date || !newSession.time
          }
        ]}
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <KlassciInputField
              label="Titre de la session"
              type="text"
              placeholder="Ex: Introduction aux fondations"
              value={newSession.title}
              onChange={(e) => setNewSession(prev => ({ ...prev, title: e.target.value }))}
              required
            />
            
            <KlassciSelectField
              label="Cours associé"
              placeholder="Sélectionner un cours"
              value={newSession.course}
              onChange={(value) => setNewSession(prev => ({ ...prev, course: value }))}
              options={courseOptions}
              required
            />
          </div>

          <KlassciTextareaField
            label="Description"
            placeholder="Décrivez le contenu de la session..."
            value={newSession.description}
            onChange={(e) => setNewSession(prev => ({ ...prev, description: e.target.value }))}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <KlassciInputField
              label="Date"
              type="date"
              value={newSession.date}
              onChange={(e) => setNewSession(prev => ({ ...prev, date: e.target.value }))}
              required
            />
            
            <KlassciInputField
              label="Heure"
              type="time"
              value={newSession.time}
              onChange={(e) => setNewSession(prev => ({ ...prev, time: e.target.value }))}
              required
            />
            
            <KlassciInputField
              label="Durée (minutes)"
              type="number"
              value={newSession.duration.toString()}
              onChange={(e) => setNewSession(prev => ({ ...prev, duration: parseInt(e.target.value) || 60 }))}
              min={15}
              max={300}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <KlassciSelectField
              label="Plateforme"
              value={newSession.platform}
              onChange={(value) => setNewSession(prev => ({ ...prev, platform: value as any }))}
              options={platforms}
            />
            
            <KlassciInputField
              label="Participants max"
              type="number"
              value={newSession.maxParticipants.toString()}
              onChange={(e) => setNewSession(prev => ({ ...prev, maxParticipants: parseInt(e.target.value) || 30 }))}
              min={1}
              max={500}
            />
          </div>

          <div>
            <label className="block font-semibold text-[#111827] mb-3">Ordre du jour</label>
            <div className="space-y-3">
              {newSession.agenda.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <KlassciInputField
                    placeholder={`Point ${index + 1}`}
                    value={item}
                    onChange={(e) => updateAgendaItem(index, e.target.value)}
                    className="flex-1"
                  />
                  {newSession.agenda.length > 1 && (
                    <button
                      onClick={() => removeAgendaItem(index)}
                      className="p-3 text-[#ef4444] hover:bg-[#ef4444]/10 rounded-xl transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <KlassciButton
                variant="secondary"
                startContent={<Plus className="w-4 h-4" />}
                onClick={addAgendaItem}
                className="w-fit"
              >
                Ajouter un point
              </KlassciButton>
            </div>
          </div>
        </div>
      </KlassciModal>

      {/* Session Details Modal */}
      <KlassciModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        title={selectedSession?.title || 'Détails de la session'}
        subtitle={selectedSession ? `${selectedSession.course} • ${selectedSession.instructor}` : ''}
        variant="info"
        size="lg"
        icon={<Eye className="w-5 h-5" />}
        actions={[
          {
            label: "Fermer",
            variant: "primary",
            onClick: () => setIsDetailsModalOpen(false)
          }
        ]}
      >
        {selectedSession && (
          <div className="space-y-6">
            <div className="bg-[#0453cb]/5 border border-[#0453cb]/10 p-4 rounded-xl">
              <p className="text-[#6b7280] mb-2 font-medium">{selectedSession.description}</p>
            </div>

            {selectedSession.agenda.length > 0 && (
              <div>
                <h4 className="font-bold text-[#111827] mb-3">Ordre du jour</h4>
                <ul className="space-y-2">
                  {selectedSession.agenda.map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-[#0453cb] text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <span className="text-[#6b7280] font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedSession.requirements.length > 0 && (
              <div>
                <h4 className="font-bold text-[#111827] mb-3">Prérequis</h4>
                <ul className="space-y-2">
                  {selectedSession.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-[#0453cb] mt-1">•</span>
                      <span className="text-[#6b7280] font-medium">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-[#10b981]/5 border border-[#10b981]/20 p-4 rounded-xl">
              <h4 className="font-bold text-[#111827] mb-3">Lien de connexion</h4>
              <div className="flex gap-3">
                <code className="flex-1 bg-[#ffffff] p-3 rounded-lg text-sm border font-medium">
                  {selectedSession.meetingLink}
                </code>
                <button className="px-4 py-2 bg-[#10b981] text-white rounded-lg hover:bg-[#059669] transition-colors font-semibold">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </KlassciModal>
    </div>
  )
}