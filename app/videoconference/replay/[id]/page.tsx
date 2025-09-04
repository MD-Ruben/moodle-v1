'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Maximize,
  Download,
  Share,
  BookmarkPlus,
  MessageSquare,
  Users,
  Calendar,
  Clock,
  Star,
  Eye,
  Settings,
  ChevronRight,
  FileText
} from 'lucide-react'
import { 
  Button,
  Card,
  CardBody,
  CardHeader,
  Slider,
  Chip,
  Avatar,
  Progress,
  Divider,
  ScrollShadow,
  Tabs,
  Tab,
  Input,
  Select,
  SelectItem
} from '@nextui-org/react'

interface ReplayData {
  id: string
  title: string
  description: string
  instructor: string
  course: string
  recordedDate: string
  duration: number // seconds
  views: number
  rating: number
  thumbnail: string
  chapters: Chapter[]
  resources: Resource[]
  comments: Comment[]
  transcript: TranscriptEntry[]
}

interface Chapter {
  id: number
  title: string
  startTime: number
  duration: number
  thumbnail: string
}

interface Resource {
  id: number
  title: string
  type: 'pdf' | 'ppt' | 'doc' | 'link'
  url: string
  size?: string
}

interface Comment {
  id: number
  author: string
  content: string
  timestamp: number // time in video
  videoTimestamp: string
  likes: number
  replies: Comment[]
}

interface TranscriptEntry {
  id: number
  startTime: number
  endTime: number
  text: string
  speaker: string
}

export default function ReplayPage() {
  const params = useParams()
  const replayId = params.id as string
  const videoRef = useRef<HTMLDivElement>(null)
  
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(75)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)

  // Mock replay data
  const replayData: ReplayData = {
    id: replayId,
    title: 'Introduction aux Fondations Spéciales',
    description: 'Session complète sur les techniques de fondations profondes, leurs applications pratiques et les cas d\'étude concrets dans différents contextes géotechniques.',
    instructor: 'Marie Dubois',
    course: 'Gros Œuvre Fondamental',
    recordedDate: '2024-01-25',
    duration: 5400, // 90 minutes
    views: 1247,
    rating: 4.8,
    thumbnail: '/logo.png',
    chapters: [
      { id: 1, title: 'Introduction générale', startTime: 0, duration: 600, thumbnail: '/logo.png' },
      { id: 2, title: 'Types de fondations profondes', startTime: 600, duration: 1200, thumbnail: '/logo.png' },
      { id: 3, title: 'Calculs et dimensionnement', startTime: 1800, duration: 1500, thumbnail: '/logo.png' },
      { id: 4, title: 'Cas pratiques', startTime: 3300, duration: 1200, thumbnail: '/logo.png' },
      { id: 5, title: 'Questions/Réponses', startTime: 4500, duration: 900, thumbnail: '/logo.png' }
    ],
    resources: [
      { id: 1, title: 'Support de cours - Fondations spéciales.pdf', type: 'pdf', url: '#', size: '2.3 MB' },
      { id: 2, title: 'Présentation PowerPoint.pptx', type: 'ppt', url: '#', size: '15.7 MB' },
      { id: 3, title: 'Tableau de calcul Excel.xlsx', type: 'doc', url: '#', size: '842 KB' },
      { id: 4, title: 'Normes DTU Foundation', type: 'link', url: '#' }
    ],
    comments: [
      {
        id: 1,
        author: 'Pierre Martin',
        content: 'Excellente explication sur les pieux battus !',
        timestamp: 750,
        videoTimestamp: '12:30',
        likes: 8,
        replies: []
      },
      {
        id: 2,
        author: 'Sophie Bernard',
        content: 'Pourriez-vous détailler davantage le calcul de portance ?',
        timestamp: 2100,
        videoTimestamp: '35:00',
        likes: 5,
        replies: [
          {
            id: 3,
            author: 'Marie Dubois',
            content: 'Bonne question ! Je détaille cela dans la partie suivante à 38:15.',
            timestamp: 2100,
            videoTimestamp: '35:00',
            likes: 12,
            replies: []
          }
        ]
      }
    ],
    transcript: [
      {
        id: 1,
        startTime: 0,
        endTime: 15,
        text: 'Bonjour à toutes et tous, bienvenue dans cette session sur les fondations spéciales.',
        speaker: 'Marie Dubois'
      },
      {
        id: 2,
        startTime: 15,
        endTime: 35,
        text: 'Aujourd\'hui nous allons voir les différents types de fondations profondes et leurs applications.',
        speaker: 'Marie Dubois'
      }
    ]
  }

  const formatTime = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const seekToTime = (time: number) => {
    setCurrentTime(time)
  }

  const seekToChapter = (startTime: number) => {
    setCurrentTime(startTime)
    setIsPlaying(true)
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return '📄'
      case 'ppt':
        return '📊'
      case 'doc':
        return '📝'
      case 'link':
        return '🔗'
      default:
        return '📎'
    }
  }

  const getCurrentChapter = () => {
    return replayData.chapters.find(chapter => 
      currentTime >= chapter.startTime && currentTime < chapter.startTime + chapter.duration
    ) || replayData.chapters[0]
  }

  const speedOptions = [
    { key: '0.5', label: '0.5x' },
    { key: '0.75', label: '0.75x' },
    { key: '1', label: '1x' },
    { key: '1.25', label: '1.25x' },
    { key: '1.5', label: '1.5x' },
    { key: '2', label: '2x' }
  ]

  // Simulate video progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= replayData.duration) {
            setIsPlaying(false)
            return replayData.duration
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, replayData.duration])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/videoconference/schedule" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-green-700">Replay</h1>
                <p className="text-sm font-semibold text-gray-600">{replayData.title}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Chip startContent={<Eye className="w-3 h-3" />} variant="flat">
                {replayData.views.toLocaleString()} vues
              </Chip>
              <Chip startContent={<Star className="w-3 h-3" />} color="warning" variant="flat">
                {replayData.rating} ★
              </Chip>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="overflow-hidden">
                <CardBody className="p-0">
                  {/* Video Container */}
                  <div 
                    ref={videoRef}
                    className="relative w-full aspect-video bg-black group cursor-pointer"
                    onMouseEnter={() => setShowControls(true)}
                    onMouseLeave={() => setShowControls(false)}
                  >
                    {/* Video Thumbnail/Placeholder */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          {isPlaying ? (
                            <Pause className="w-12 h-12 text-white ml-1" />
                          ) : (
                            <Play className="w-12 h-12 text-white ml-1" />
                          )}
                        </div>
                        <h3 className="text-lg font-bold">{replayData.instructor}</h3>
                        <p className="text-gray-300">Chapitre: {getCurrentChapter()?.title}</p>
                      </div>
                    </div>

                    {/* Play Button Overlay */}
                    <div 
                      className="absolute inset-0 flex items-center justify-center bg-black/30"
                      onClick={togglePlay}
                    >
                      <Button
                        isIconOnly
                        color="success"
                        variant="shadow"
                        size="lg"
                        className="w-20 h-20 rounded-full"
                      >
                        {isPlaying ? (
                          <Pause className="w-8 h-8" />
                        ) : (
                          <Play className="w-8 h-8 ml-1" />
                        )}
                      </Button>
                    </div>

                    {/* Video Controls */}
                    {showControls && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                        {/* Progress Bar */}
                        <div className="mb-4">
                          <Slider
                            size="sm"
                            step={1}
                            maxValue={replayData.duration}
                            minValue={0}
                            value={currentTime}
                            onChange={(value) => seekToTime(value as number)}
                            className="w-full"
                            classNames={{
                              track: "bg-white/20",
                              filler: "bg-green-500",
                              thumb: "bg-green-500"
                            }}
                          />
                          <div className="flex justify-between text-white text-sm mt-1">
                            <span>{formatTime(currentTime)}</span>
                            <span>{formatTime(replayData.duration)}</span>
                          </div>
                        </div>

                        {/* Control Buttons */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Button
                              isIconOnly
                              variant="flat"
                              onPress={() => seekToTime(Math.max(0, currentTime - 10))}
                              className="text-white"
                            >
                              <SkipBack className="w-4 h-4" />
                            </Button>
                            
                            <Button
                              isIconOnly
                              color="success"
                              onPress={togglePlay}
                            >
                              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                            </Button>
                            
                            <Button
                              isIconOnly
                              variant="flat"
                              onPress={() => seekToTime(Math.min(replayData.duration, currentTime + 10))}
                              className="text-white"
                            >
                              <SkipForward className="w-4 h-4" />
                            </Button>

                            <div className="flex items-center space-x-2">
                              <Button
                                isIconOnly
                                variant="flat"
                                onPress={() => setIsMuted(!isMuted)}
                                className="text-white"
                              >
                                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                              </Button>
                              <Slider
                                size="sm"
                                step={1}
                                maxValue={100}
                                minValue={0}
                                value={isMuted ? 0 : volume}
                                onChange={(value) => {
                                  setVolume(value as number)
                                  setIsMuted(false)
                                }}
                                className="w-20"
                                classNames={{
                                  track: "bg-white/20",
                                  filler: "bg-white",
                                  thumb: "bg-white"
                                }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Select
                              size="sm"
                              selectedKeys={[playbackSpeed.toString()]}
                              onSelectionChange={(keys) => setPlaybackSpeed(parseFloat(Array.from(keys)[0] as string))}
                              className="w-20"
                              classNames={{
                                trigger: "bg-white/20 text-white",
                                value: "text-white"
                              }}
                            >
                              {speedOptions.map((speed) => (
                                <SelectItem key={speed.key} value={speed.key}>
                                  {speed.label}
                                </SelectItem>
                              ))}
                            </Select>

                            <Button
                              isIconOnly
                              variant="flat"
                              onPress={() => setIsFullscreen(!isFullscreen)}
                              className="text-white"
                            >
                              <Maximize className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Video Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <h2 className="text-2xl font-bold">{replayData.title}</h2>
                      <p className="text-gray-600">{replayData.course} • {replayData.instructor}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="bordered" startContent={<BookmarkPlus className="w-4 h-4" />}>
                        Marquer
                      </Button>
                      <Button variant="bordered" startContent={<Share className="w-4 h-4" />}>
                        Partager
                      </Button>
                      <Button color="success" startContent={<Download className="w-4 h-4" />}>
                        Télécharger
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                  <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Enregistré le {formatDate(replayData.recordedDate)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Durée: {formatTime(replayData.duration)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="w-4 h-4" />
                      <span>{replayData.views.toLocaleString()} vues</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700">{replayData.description}</p>
                </CardBody>
              </Card>
            </motion.div>

            {/* Chapters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-bold">Chapitres</h3>
                </CardHeader>
                <CardBody className="pt-0">
                  <div className="space-y-3">
                    {replayData.chapters.map((chapter, index) => (
                      <div
                        key={chapter.id}
                        className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                          currentTime >= chapter.startTime && currentTime < chapter.startTime + chapter.duration
                            ? 'bg-green-50 border border-green-200'
                            : 'border border-transparent'
                        }`}
                        onClick={() => seekToChapter(chapter.startTime)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-16 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{chapter.title}</h4>
                            <div className="text-sm text-gray-600 flex items-center space-x-2">
                              <span>{formatTime(chapter.startTime)}</span>
                              <span>•</span>
                              <span>{formatTime(chapter.duration)} min</span>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-bold">Instructeur</h3>
                </CardHeader>
                <CardBody className="pt-0">
                  <div className="flex items-center space-x-3 mb-4">
                    <Avatar
                      name={replayData.instructor.split(' ').map(n => n[0]).join('')}
                      className="bg-green-600 text-white"
                      size="lg"
                    />
                    <div>
                      <h4 className="font-bold">{replayData.instructor}</h4>
                      <p className="text-gray-600 text-sm">Expert en Gros Œuvre</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">
                    Plus de 15 ans d'expérience dans le secteur du BTP, spécialisée dans les techniques de fondations et de gros œuvre.
                  </p>
                </CardBody>
              </Card>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-bold">Ressources</h3>
                </CardHeader>
                <CardBody className="pt-0">
                  <div className="space-y-3">
                    {replayData.resources.map((resource) => (
                      <div key={resource.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg transition-colors">
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{getResourceIcon(resource.type)}</span>
                          <div>
                            <p className="font-medium text-sm">{resource.title}</p>
                            {resource.size && (
                              <p className="text-gray-500 text-xs">{resource.size}</p>
                            )}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="bordered"
                          startContent={<Download className="w-3 h-3" />}
                        >
                          Télécharger
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Comments & Transcript */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardBody className="p-0">
                  <Tabs className="w-full">
                    <Tab
                      key="comments"
                      title={
                        <div className="flex items-center space-x-2">
                          <MessageSquare className="w-4 h-4" />
                          <span>Commentaires ({replayData.comments.length})</span>
                        </div>
                      }
                    >
                      <div className="p-4 space-y-4">
                        {replayData.comments.map((comment) => (
                          <div key={comment.id} className="space-y-2">
                            <div className="flex items-start space-x-3">
                              <Avatar
                                name={comment.author.split(' ').map(n => n[0]).join('')}
                                size="sm"
                                className="bg-blue-600 text-white"
                              />
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-1">
                                  <span className="font-medium text-sm">{comment.author}</span>
                                  <button
                                    onClick={() => seekToTime(comment.timestamp)}
                                    className="text-blue-600 text-xs hover:underline"
                                  >
                                    {comment.videoTimestamp}
                                  </button>
                                </div>
                                <p className="text-sm text-gray-700">{comment.content}</p>
                                <div className="flex items-center space-x-3 mt-2">
                                  <button className="flex items-center space-x-1 text-gray-500 hover:text-gray-700">
                                    <Star className="w-3 h-3" />
                                    <span className="text-xs">{comment.likes}</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                            
                            {/* Replies */}
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="ml-8 flex items-start space-x-3">
                                <Avatar
                                  name={reply.author.split(' ').map(n => n[0]).join('')}
                                  size="sm"
                                  className="bg-green-600 text-white"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <span className="font-medium text-sm">{reply.author}</span>
                                    <Chip size="sm" color="success" variant="flat">Instructeur</Chip>
                                  </div>
                                  <p className="text-sm text-gray-700">{reply.content}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </Tab>
                    
                    <Tab
                      key="transcript"
                      title={
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4" />
                          <span>Transcription</span>
                        </div>
                      }
                    >
                      <ScrollShadow className="h-96 p-4">
                        <div className="space-y-3">
                          {replayData.transcript.map((entry) => (
                            <div
                              key={entry.id}
                              className="cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                              onClick={() => seekToTime(entry.startTime)}
                            >
                              <div className="flex items-start space-x-3">
                                <span className="text-blue-600 text-sm font-medium min-w-[60px]">
                                  {formatTime(entry.startTime)}
                                </span>
                                <div className="flex-1">
                                  <span className="font-medium text-sm text-gray-800">{entry.speaker}: </span>
                                  <span className="text-sm text-gray-700">{entry.text}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollShadow>
                    </Tab>
                  </Tabs>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}