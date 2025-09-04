'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Video,
  VideoOff,
  Mic,
  MicOff,
  Share,
  Users,
  MessageSquare,
  Settings,
  Phone,
  Hand,
  Monitor,
  Volume2,
  VolumeX,
  Maximize,
  MoreVertical,
  Camera,
  Wifi
} from 'lucide-react'
import { 
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Chip,
  Avatar,
  AvatarGroup,
  Switch,
  Slider,
  Divider,
  ScrollShadow,
  Tabs,
  Tab
} from '@nextui-org/react'

interface ChatMessage {
  id: number
  sender: string
  message: string
  timestamp: string
  isPrivate: boolean
}

interface Participant {
  id: number
  name: string
  role: 'instructor' | 'student' | 'moderator'
  isVideoOn: boolean
  isMicOn: boolean
  isHandRaised: boolean
  connectionStatus: 'excellent' | 'good' | 'poor'
}

export default function LiveSessionPage() {
  const params = useParams()
  const sessionId = params.id as string
  
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isMicOn, setIsMicOn] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [isHandRaised, setIsHandRaised] = useState(false)
  const [volume, setVolume] = useState(75)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [connectionQuality, setConnectionQuality] = useState<'excellent' | 'good' | 'poor'>('excellent')

  // Mock session data
  const sessionData = {
    id: sessionId,
    title: 'Introduction aux Fondations Spéciales',
    instructor: 'Marie Dubois',
    course: 'Gros Œuvre Fondamental',
    startTime: '14:00',
    duration: 90,
    currentTime: '14:35',
    participantCount: 23,
    maxParticipants: 30,
    isRecording: true,
    agenda: [
      { item: 'Introduction aux fondations', completed: true },
      { item: 'Types de fondations profondes', completed: true },
      { item: 'Cas pratiques', completed: false },
      { item: 'Questions/Réponses', completed: false }
    ]
  }

  // Mock participants
  const participants: Participant[] = [
    {
      id: 1,
      name: 'Marie Dubois',
      role: 'instructor',
      isVideoOn: true,
      isMicOn: true,
      isHandRaised: false,
      connectionStatus: 'excellent'
    },
    {
      id: 2,
      name: 'Pierre Martin',
      role: 'student',
      isVideoOn: true,
      isMicOn: false,
      isHandRaised: true,
      connectionStatus: 'good'
    },
    {
      id: 3,
      name: 'Sophie Bernard',
      role: 'student',
      isVideoOn: false,
      isMicOn: false,
      isHandRaised: false,
      connectionStatus: 'excellent'
    },
    {
      id: 4,
      name: 'Jean Leroy',
      role: 'moderator',
      isVideoOn: true,
      isMicOn: false,
      isHandRaised: false,
      connectionStatus: 'good'
    }
  ]

  // Mock chat messages
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'Marie Dubois',
      message: 'Bienvenue à cette session sur les fondations spéciales !',
      timestamp: '14:00',
      isPrivate: false
    },
    {
      id: 2,
      sender: 'Pierre Martin',
      message: 'Merci Marie, j\'ai hâte de commencer',
      timestamp: '14:02',
      isPrivate: false
    },
    {
      id: 3,
      sender: 'Sophie Bernard',
      message: 'Est-ce que les slides seront partagées après ?',
      timestamp: '14:15',
      isPrivate: false
    },
    {
      id: 4,
      sender: 'Marie Dubois',
      message: 'Oui, tous les documents seront disponibles sur la plateforme',
      timestamp: '14:16',
      isPrivate: false
    }
  ])

  const getCurrentTime = () => {
    const now = new Date()
    return now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  }

  const getElapsedTime = () => {
    // Simulation du temps écoulé
    return '35 min'
  }

  const sendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: chatMessages.length + 1,
        sender: 'Vous',
        message: chatMessage,
        timestamp: getCurrentTime(),
        isPrivate: false
      }
      setChatMessages([...chatMessages, newMessage])
      setChatMessage('')
    }
  }

  const toggleHandRaise = () => {
    setIsHandRaised(!isHandRaised)
  }

  const getConnectionIcon = (status: string) => {
    switch (status) {
      case 'excellent':
        return <Wifi className="w-4 h-4 text-green-500" />
      case 'good':
        return <Wifi className="w-4 h-4 text-yellow-500" />
      case 'poor':
        return <Wifi className="w-4 h-4 text-red-500" />
      default:
        return <Wifi className="w-4 h-4 text-gray-400" />
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'instructor':
        return 'success'
      case 'moderator':
        return 'warning'
      case 'student':
        return 'primary'
      default:
        return 'default'
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'instructor':
        return 'Instructeur'
      case 'moderator':
        return 'Modérateur'
      case 'student':
        return 'Étudiant'
      default:
        return role
    }
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center space-x-4">
            <Link href="/videoconference/schedule" className="p-2 hover:bg-gray-800 rounded-xl transition-colors duration-300">
              <ArrowLeft className="w-5 h-5 text-white" />
            </Link>
            <div className="text-white">
              <h1 className="font-bold">{sessionData.title}</h1>
              <p className="text-sm text-gray-300">{sessionData.course} • {sessionData.instructor}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {sessionData.isRecording && (
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 text-sm font-medium">REC</span>
              </div>
            )}
            
            <div className="text-white text-sm">
              <div>Temps écoulé: {getElapsedTime()}</div>
              <div>Participants: {sessionData.participantCount}/{sessionData.maxParticipants}</div>
            </div>
            
            {getConnectionIcon(connectionQuality)}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex h-screen pt-16">
        {/* Video Area */}
        <div className="flex-1 relative">
          {/* Main Video */}
          <div className="h-full bg-gray-900 flex items-center justify-center relative">
            {/* Simulated Video Feed */}
            <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-16 h-16 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-2">{sessionData.instructor}</h2>
                <p className="text-gray-300">Partage d'écran en cours...</p>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center space-x-4 bg-black/60 backdrop-blur-sm rounded-full px-6 py-3">
                <Button
                  isIconOnly
                  color={isMicOn ? "success" : "danger"}
                  variant="flat"
                  onPress={() => setIsMicOn(!isMicOn)}
                  className="rounded-full"
                >
                  {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                </Button>
                
                <Button
                  isIconOnly
                  color={isVideoOn ? "success" : "danger"}
                  variant="flat"
                  onPress={() => setIsVideoOn(!isVideoOn)}
                  className="rounded-full"
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
                
                <Button
                  isIconOnly
                  color={isHandRaised ? "warning" : "default"}
                  variant="flat"
                  onPress={toggleHandRaise}
                  className="rounded-full"
                >
                  <Hand className="w-5 h-5" />
                </Button>
                
                <Button
                  isIconOnly
                  color="default"
                  variant="flat"
                  className="rounded-full"
                >
                  <Share className="w-5 h-5" />
                </Button>
                
                <Button
                  isIconOnly
                  color="danger"
                  variant="flat"
                  className="rounded-full"
                >
                  <Phone className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Participants Grid */}
            <div className="absolute top-4 right-4 grid grid-cols-2 gap-2">
              {participants.slice(0, 4).map((participant) => (
                <div
                  key={participant.id}
                  className="w-24 h-16 bg-gray-800 rounded-lg border border-gray-700 flex items-center justify-center relative overflow-hidden"
                >
                  {participant.isVideoOn ? (
                    <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                      <Avatar
                        name={participant.name.split(' ').map(n => n[0]).join('')}
                        className="bg-green-600 text-white"
                        size="sm"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                      <Avatar
                        name={participant.name.split(' ').map(n => n[0]).join('')}
                        className="bg-gray-600 text-white"
                        size="sm"
                      />
                    </div>
                  )}
                  
                  {/* Participant Status */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-1 truncate">
                    {participant.name.split(' ')[0]}
                  </div>
                  
                  {/* Mic Status */}
                  <div className="absolute top-1 left-1">
                    {participant.isMicOn ? (
                      <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <Mic className="w-2 h-2 text-white" />
                      </div>
                    ) : (
                      <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                        <MicOff className="w-2 h-2 text-white" />
                      </div>
                    )}
                  </div>
                  
                  {/* Hand Raised */}
                  {participant.isHandRaised && (
                    <div className="absolute top-1 right-1">
                      <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                        <Hand className="w-2 h-2 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        {isChatOpen && (
          <div className="w-80 bg-gray-900 border-l border-gray-700 flex flex-col">
            <Tabs
              selectedKey="chat"
              className="flex-none"
              classNames={{
                tabList: "bg-gray-800",
                tab: "text-white data-[selected=true]:text-green-400"
              }}
            >
              <Tab
                key="chat"
                title={
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat</span>
                  </div>
                }
              >
                {/* Chat Section */}
                <div className="flex flex-col h-full">
                  {/* Messages */}
                  <ScrollShadow className="flex-1 p-4 space-y-4">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-white">{msg.sender}</span>
                          <span className="text-xs text-gray-400">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-300 break-words">{msg.message}</p>
                      </div>
                    ))}
                  </ScrollShadow>

                  {/* Message Input */}
                  <div className="flex-none p-4 border-t border-gray-700">
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Tapez votre message..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="flex-1"
                        classNames={{
                          input: "text-white",
                          inputWrapper: "bg-gray-800 border-gray-600"
                        }}
                      />
                      <Button
                        color="success"
                        onPress={sendMessage}
                        isDisabled={!chatMessage.trim()}
                      >
                        Envoyer
                      </Button>
                    </div>
                  </div>
                </div>
              </Tab>
              
              <Tab
                key="participants"
                title={
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>Participants ({participants.length})</span>
                  </div>
                }
              >
                {/* Participants List */}
                <div className="p-4 space-y-3">
                  {participants.map((participant) => (
                    <div key={participant.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar
                          name={participant.name.split(' ').map(n => n[0]).join('')}
                          className="bg-green-600 text-white"
                          size="sm"
                        />
                        <div>
                          <div className="text-white text-sm font-medium">{participant.name}</div>
                          <Chip
                            size="sm"
                            color={getRoleColor(participant.role)}
                            variant="flat"
                            className="text-xs"
                          >
                            {getRoleLabel(participant.role)}
                          </Chip>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {participant.isHandRaised && (
                          <Hand className="w-4 h-4 text-yellow-500" />
                        )}
                        {participant.isMicOn ? (
                          <Mic className="w-4 h-4 text-green-500" />
                        ) : (
                          <MicOff className="w-4 h-4 text-red-500" />
                        )}
                        {getConnectionIcon(participant.connectionStatus)}
                      </div>
                    </div>
                  ))}
                </div>
              </Tab>
              
              <Tab
                key="agenda"
                title={
                  <div className="flex items-center space-x-2">
                    <Settings className="w-4 h-4" />
                    <span>Agenda</span>
                  </div>
                }
              >
                {/* Agenda */}
                <div className="p-4 space-y-4">
                  {sessionData.agenda.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        item.completed ? 'bg-green-500 text-white' : 'bg-gray-600 text-gray-300'
                      }`}>
                        {item.completed ? '✓' : index + 1}
                      </div>
                      <span className={`text-sm ${
                        item.completed ? 'text-gray-400 line-through' : 'text-white'
                      }`}>
                        {item.item}
                      </span>
                    </div>
                  ))}
                </div>
              </Tab>
            </Tabs>
          </div>
        )}
      </div>

      {/* Settings Panel */}
      <div className="absolute bottom-4 left-4">
        <Card className="bg-black/60 backdrop-blur-sm border border-gray-700">
          <CardBody className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-white" />
                <Slider
                  size="sm"
                  step={1}
                  maxValue={100}
                  minValue={0}
                  value={volume}
                  onChange={(value) => setVolume(value as number)}
                  className="max-w-md"
                  classNames={{
                    track: "bg-gray-700",
                    thumb: "bg-green-500"
                  }}
                />
              </div>
              
              <Button
                isIconOnly
                variant="flat"
                onPress={() => setIsChatOpen(!isChatOpen)}
                className="text-white"
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}