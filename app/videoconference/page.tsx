'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Video,
  Plus,
  Calendar,
  Clock,
  Users,
  Settings,
  Mic,
  MicOff,
  Camera,
  CameraOff,
  Monitor,
  Phone,
  PhoneCall,
  ArrowLeft,
  Play,
  History,
  Star,
  Search,
  Filter
} from 'lucide-react'
import { 
  Input,
  Button,
  Card,
  CardBody,
  Avatar,
  Chip,
  Select,
  SelectItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Divider
} from '@nextui-org/react'

interface RecentMeeting {
  id: string
  title: string
  date: string
  duration: string
  participants: number
  type: 'scheduled' | 'instant' | 'recorded'
}

interface UpcomingMeeting {
  id: string
  title: string
  course: string
  time: string
  participants: string[]
  status: 'starting' | 'scheduled'
}

export default function VideoConferencePage() {
  const [isCameraOn, setIsCameraOn] = useState(true)
  const [isMicOn, setIsMicOn] = useState(true)
  const [meetingCode, setMeetingCode] = useState('')
  const {isOpen: isJoinModalOpen, onOpen: onJoinModalOpen, onOpenChange: onJoinModalOpenChange} = useDisclosure()

  // Mock data
  const recentMeetings: RecentMeeting[] = [
    {
      id: '1',
      title: 'Cours Gros Œuvre - Module 3',
      date: 'Hier, 14:00',
      duration: '1h 30min',
      participants: 25,
      type: 'scheduled'
    },
    {
      id: '2', 
      title: 'Session Q&A Sécurité',
      date: 'Lundi, 10:00',
      duration: '45min',
      participants: 18,
      type: 'instant'
    },
    {
      id: '3',
      title: 'Réunion projet final',
      date: 'Vendredi dernier',
      duration: '2h 15min',
      participants: 12,
      type: 'recorded'
    }
  ]

  const upcomingMeetings: UpcomingMeeting[] = [
    {
      id: '1',
      title: 'Introduction aux Fondations Spéciales',
      course: 'Gros Œuvre Fondamental',
      time: 'Dans 15 min',
      participants: ['Marie Dubois', 'Pierre Martin', 'Sophie Bernard'],
      status: 'starting'
    },
    {
      id: '2',
      title: 'Atelier Pratique EPI',
      course: 'Sécurité Chantier', 
      time: 'Aujourd\'hui, 16:00',
      participants: ['Pierre Martin', 'Jean Leroy'],
      status: 'scheduled'
    }
  ]

  const handleStartInstantMeeting = () => {
    // Logic to start instant meeting
    console.log('Starting instant meeting...')
  }

  const handleJoinMeeting = () => {
    if (meetingCode.trim()) {
      console.log('Joining meeting:', meetingCode)
      onJoinModalOpenChange()
    }
  }

  const handleScheduleMeeting = () => {
    // Redirect to schedule page
    window.location.href = '/videoconference/schedule'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/student" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-gray-900">ES BTP Meet</h1>
                  <p className="text-sm font-medium text-gray-500">Visioconférences sécurisées</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button 
                variant="light" 
                isIconOnly
                className="text-gray-600 hover:text-gray-900"
              >
                <Settings className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Actions Section */}
          <div className="xl:col-span-2 space-y-8">
            
            {/* Hero Section - Camera Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl">
                <CardBody className="p-8">
                  <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl relative overflow-hidden mb-6">
                    {isCameraOn ? (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-green-600/20 flex items-center justify-center">
                        <div className="text-center">
                          <Avatar 
                            name="Vous"
                            className="w-24 h-24 text-2xl bg-gradient-to-br from-blue-600 to-blue-700 mb-4"
                          />
                          <p className="text-white/80">Aperçu de votre caméra</p>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                        <div className="text-center">
                          <CameraOff className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-400">Caméra désactivée</p>
                        </div>
                      </div>
                    )}
                    
                    {/* Camera Controls Overlay */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                      <Button
                        isIconOnly
                        size="lg"
                        className={`rounded-full ${isMicOn ? 'bg-white/20 hover:bg-white/30' : 'bg-red-500 hover:bg-red-600'} transition-all duration-300`}
                        onPress={() => setIsMicOn(!isMicOn)}
                      >
                        {isMicOn ? (
                          <Mic className="w-6 h-6 text-white" />
                        ) : (
                          <MicOff className="w-6 h-6 text-white" />
                        )}
                      </Button>
                      
                      <Button
                        isIconOnly
                        size="lg"
                        className={`rounded-full ${isCameraOn ? 'bg-white/20 hover:bg-white/30' : 'bg-red-500 hover:bg-red-600'} transition-all duration-300`}
                        onPress={() => setIsCameraOn(!isCameraOn)}
                      >
                        {isCameraOn ? (
                          <Camera className="w-6 h-6 text-white" />
                        ) : (
                          <CameraOff className="w-6 h-6 text-white" />
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6"
                      startContent={<Video className="w-5 h-5" />}
                      onPress={handleStartInstantMeeting}
                    >
                      Nouvelle réunion
                    </Button>
                    
                    <Button
                      size="lg"
                      variant="bordered"
                      className="border-white/30 text-white hover:bg-white/10 font-semibold py-6"
                      startContent={<PhoneCall className="w-5 h-5" />}
                      onPress={onJoinModalOpen}
                    >
                      Rejoindre
                    </Button>
                    
                    <Button
                      size="lg"
                      variant="bordered"
                      className="border-white/30 text-white hover:bg-white/10 font-semibold py-6"
                      startContent={<Calendar className="w-5 h-5" />}
                      onPress={handleScheduleMeeting}
                    >
                      Planifier
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Recent Meetings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Réunions récentes</h2>
                <Link href="/videoconference/schedule">
                  <Button variant="light" size="sm" endContent={<Calendar className="w-4 h-4" />}>
                    Voir tout
                  </Button>
                </Link>
              </div>
              
              <div className="space-y-4">
                {recentMeetings.map((meeting) => (
                  <Card key={meeting.id} className="hover:shadow-md transition-shadow duration-300">
                    <CardBody className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            meeting.type === 'scheduled' ? 'bg-blue-100 text-blue-600' :
                            meeting.type === 'instant' ? 'bg-green-100 text-green-600' :
                            'bg-purple-100 text-purple-600'
                          }`}>
                            {meeting.type === 'recorded' ? (
                              <Play className="w-6 h-6" />
                            ) : (
                              <Video className="w-6 h-6" />
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>{meeting.date}</span>
                              <span>•</span>
                              <span className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>{meeting.duration}</span>
                              </span>
                              <span>•</span>
                              <span className="flex items-center space-x-1">
                                <Users className="w-4 h-4" />
                                <span>{meeting.participants} participants</span>
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Chip 
                            size="sm" 
                            variant="flat"
                            color={
                              meeting.type === 'scheduled' ? 'primary' :
                              meeting.type === 'instant' ? 'success' : 'secondary'
                            }
                          >
                            {meeting.type === 'scheduled' ? 'Programmée' :
                             meeting.type === 'instant' ? 'Instantanée' : 'Enregistrée'}
                          </Chip>
                          {meeting.type === 'recorded' && (
                            <Link href={`/videoconference/replay/${meeting.id}`}>
                              <Button size="sm" variant="flat" startContent={<Play className="w-4 h-4" />}>
                                Voir
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Upcoming Meetings */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="shadow-lg">
                <CardBody className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Prochaines réunions</h3>
                  <div className="space-y-4">
                    {upcomingMeetings.map((meeting) => (
                      <div key={meeting.id} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 text-sm">{meeting.title}</h4>
                            <p className="text-xs text-gray-500 mb-2">{meeting.course}</p>
                            <div className="flex items-center space-x-2 mb-2">
                              <Clock className="w-3 h-3 text-gray-400" />
                              <span className={`text-xs font-medium ${
                                meeting.status === 'starting' ? 'text-green-600' : 'text-gray-600'
                              }`}>
                                {meeting.time}
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              {meeting.participants.slice(0, 3).map((participant, index) => (
                                <Avatar
                                  key={index}
                                  name={participant.split(' ').map(n => n[0]).join('')}
                                  size="sm"
                                  className="w-6 h-6 text-xs bg-gradient-to-br from-blue-600 to-blue-700"
                                />
                              ))}
                              {meeting.participants.length > 3 && (
                                <span className="text-xs text-gray-500 ml-1">
                                  +{meeting.participants.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                          {meeting.status === 'starting' && (
                            <Link href={`/videoconference/live/${meeting.id}`}>
                              <Button 
                                size="sm" 
                                color="success"
                                className="ml-2"
                                startContent={<Video className="w-3 h-3" />}
                              >
                                Rejoindre
                              </Button>
                            </Link>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Divider className="my-4" />
                  
                  <Link href="/videoconference/schedule">
                    <Button 
                      variant="flat" 
                      className="w-full" 
                      startContent={<Calendar className="w-4 h-4" />}
                    >
                      Voir le planning complet
                    </Button>
                  </Link>
                </CardBody>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg">
                <CardBody className="p-6">
                  <h3 className="text-lg font-bold mb-4">Vos statistiques</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-blue-100">Réunions ce mois</span>
                      <span className="font-bold">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-100">Temps total</span>
                      <span className="font-bold">8h 30m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-100">Participants moyens</span>
                      <span className="font-bold">18</span>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Join Meeting Modal */}
      <Modal 
        isOpen={isJoinModalOpen} 
        onOpenChange={onJoinModalOpenChange}
        placement="center"
        size="md"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-bold">Rejoindre une réunion</h3>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <Input
                    label="Code de la réunion"
                    placeholder="Entrez le code ou le lien de la réunion"
                    value={meetingCode}
                    onChange={(e) => setMeetingCode(e.target.value)}
                    variant="bordered"
                    startContent={<PhoneCall className="w-4 h-4 text-gray-400" />}
                  />
                  <div className="text-sm text-gray-500">
                    Vous pouvez entrer un code de réunion (ex: abc-defg-hij) ou coller un lien complet.
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="flat" onPress={onClose}>
                  Annuler
                </Button>
                <Button 
                  color="primary" 
                  onPress={handleJoinMeeting}
                  isDisabled={!meetingCode.trim()}
                  className="bg-blue-600"
                >
                  Rejoindre
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}