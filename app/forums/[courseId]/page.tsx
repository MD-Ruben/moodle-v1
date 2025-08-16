'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  ArrowLeft,
  Search,
  Plus,
  MessageSquare,
  Pin,
  Clock,
  TrendingUp,
  Users,
  Eye,
  ThumbsUp,
  Filter,
  Tag,
  BookOpen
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
  Divider,
  Progress
} from '@nextui-org/react'

interface CourseForumThread {
  id: number
  title: string
  author: string
  type: 'question' | 'discussion' | 'announcement'
  replies: number
  views: number
  likes: number
  lastActivity: string
  isPinned: boolean
  isSolved: boolean
  hasNewPosts: boolean
  preview: string
  moduleNumber?: number
}

interface CourseInfo {
  id: string
  title: string
  instructor: string
  progress: number
  totalModules: number
}

export default function CourseForumPage() {
  const params = useParams()
  const courseId = params.courseId as string
  
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('all')
  const [sortBy, setSortBy] = useState('recent')

  // Mock course data
  const courseInfo: CourseInfo = {
    id: courseId,
    title: 'Gros Œuvre Fondamental',
    instructor: 'Marie Dubois',
    progress: 78,
    totalModules: 12
  }

  // Mock data - discussions spécifiques au cours
  const mockThreads: CourseForumThread[] = [
    {
      id: 1,
      title: 'Question sur le calcul de charge des fondations',
      author: 'Pierre Durand',
      type: 'question',
      replies: 8,
      views: 45,
      likes: 12,
      lastActivity: '1h',
      isPinned: false,
      isSolved: true,
      hasNewPosts: false,
      preview: 'J\'ai des difficultés à comprendre le calcul de charge pour les fondations profondes...',
      moduleNumber: 3
    },
    {
      id: 2,
      title: 'Annonce : Nouveau module sur les fondations spéciales',
      author: 'Marie Dubois',
      type: 'announcement',
      replies: 15,
      views: 89,
      likes: 25,
      lastActivity: '2h',
      isPinned: true,
      isSolved: false,
      hasNewPosts: true,
      preview: 'Un nouveau module sur les fondations spéciales est maintenant disponible...'
    },
    {
      id: 3,
      title: 'Retour d\'expérience : chantier de fondations',
      author: 'Sophie Martin',
      type: 'discussion',
      replies: 12,
      views: 67,
      likes: 18,
      lastActivity: '4h',
      isPinned: false,
      isSolved: false,
      hasNewPosts: true,
      preview: 'Je partage mon expérience récente sur un chantier complexe de fondations...',
      moduleNumber: 4
    },
    {
      id: 4,
      title: 'Aide sur l\'exercice 2.3 - Types de béton',
      author: 'Jean Moreau',
      type: 'question',
      replies: 6,
      views: 34,
      likes: 8,
      lastActivity: '1j',
      isPinned: false,
      isSolved: false,
      hasNewPosts: false,
      preview: 'Je bloque sur l\'exercice 2.3 concernant les différents types de béton...',
      moduleNumber: 2
    },
    {
      id: 5,
      title: 'Discussion : Meilleures pratiques pour le coulage',
      author: 'Lucie Bernard',
      type: 'discussion',
      replies: 20,
      views: 156,
      likes: 32,
      lastActivity: '2j',
      isPinned: false,
      isSolved: false,
      hasNewPosts: false,
      preview: 'Partageons nos expériences et meilleures pratiques pour le coulage du béton...',
      moduleNumber: 5
    }
  ]

  const typeOptions = [
    { key: 'all', label: 'Tous les types' },
    { key: 'question', label: 'Questions' },
    { key: 'discussion', label: 'Discussions' },
    { key: 'announcement', label: 'Annonces' }
  ]

  const sortOptions = [
    { key: 'recent', label: 'Plus récents' },
    { key: 'popular', label: 'Plus populaires' },
    { key: 'replies', label: 'Plus de réponses' },
    { key: 'unsolved', label: 'Non résolus' }
  ]

  const filteredThreads = mockThreads.filter(thread => {
    const matchesSearch = 
      thread.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.preview.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = selectedType === 'all' || thread.type === selectedType
    
    return matchesSearch && matchesType
  })

  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'question':
        return { color: 'primary', label: 'Question', icon: '?' }
      case 'discussion':
        return { color: 'success', label: 'Discussion', icon: '💬' }
      case 'announcement':
        return { color: 'warning', label: 'Annonce', icon: '📢' }
      default:
        return { color: 'default', label: type, icon: '●' }
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k'
    }
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href={`/courses/${courseId}`} className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-green-700">Forum du Cours</h1>
                <p className="text-sm font-semibold text-gray-600">{courseInfo.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button color="success" startContent={<Plus className="w-4 h-4" />}>
                Nouvelle discussion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Course Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-1">{courseInfo.title}</h2>
                    <p className="text-green-100">Instructeur: {courseInfo.instructor}</p>
                    <p className="text-green-100 text-sm">{courseInfo.totalModules} modules au total</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold mb-2">{courseInfo.progress}%</div>
                  <Progress 
                    value={courseInfo.progress} 
                    className="max-w-[200px]"
                    color="default"
                    classNames={{
                      track: "bg-white/20",
                      indicator: "bg-white"
                    }}
                  />
                  <p className="text-green-100 text-sm mt-1">Votre progression</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col md:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                <Input
                  type="text"
                  placeholder="Rechercher dans le forum du cours..."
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

              {/* Type Filter */}
              <Select
                placeholder="Type"
                selectedKeys={[selectedType]}
                onSelectionChange={(keys) => setSelectedType(Array.from(keys)[0] as string)}
                className="min-w-[160px]"
                variant="bordered"
                startContent={<Filter className="w-4 h-4 text-gray-400" />}
              >
                {typeOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>

              {/* Sort */}
              <Select
                placeholder="Trier par"
                selectedKeys={[sortBy]}
                onSelectionChange={(keys) => setSortBy(Array.from(keys)[0] as string)}
                className="min-w-[160px]"
                variant="bordered"
                startContent={<TrendingUp className="w-4 h-4 text-gray-400" />}
              >
                {sortOptions.map((option) => (
                  <SelectItem key={option.key} value={option.key}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card>
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold text-green-600 mb-1">{filteredThreads.length}</div>
              <div className="text-sm text-gray-600">Discussions</div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {filteredThreads.filter(t => t.type === 'question').length}
              </div>
              <div className="text-sm text-gray-600">Questions</div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold text-orange-600 mb-1">
                {filteredThreads.filter(t => t.type === 'question' && !t.isSolved).length}
              </div>
              <div className="text-sm text-gray-600">Non résolues</div>
            </CardBody>
          </Card>
          <Card>
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold text-purple-600 mb-1">
                {filteredThreads.filter(t => t.hasNewPosts).length}
              </div>
              <div className="text-sm text-gray-600">Nouveaux posts</div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Threads List */}
        <div className="space-y-4">
          {filteredThreads.map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  thread.hasNewPosts ? 'border-l-4 border-l-green-500 bg-green-50/30' : ''
                }`}
                isPressable
              >
                <CardBody className="p-6">
                  <div className="flex items-start space-x-4">
                    {/* Type Icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                      thread.type === 'question' ? 'bg-blue-500' :
                      thread.type === 'discussion' ? 'bg-green-500' :
                      'bg-orange-500'
                    }`}>
                      {getTypeConfig(thread.type).icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {thread.isPinned && <Pin className="w-4 h-4 text-green-500" />}
                          <Chip 
                            size="sm" 
                            color={getTypeConfig(thread.type).color}
                            variant="flat"
                          >
                            {getTypeConfig(thread.type).label}
                          </Chip>
                          {thread.type === 'question' && thread.isSolved && (
                            <Chip size="sm" color="success" variant="flat">✓ Résolu</Chip>
                          )}
                          {thread.hasNewPosts && (
                            <Chip size="sm" color="success" variant="flat">Nouveau</Chip>
                          )}
                          {thread.moduleNumber && (
                            <Chip size="sm" variant="bordered">Module {thread.moduleNumber}</Chip>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">{thread.lastActivity}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-green-600 transition-colors">
                        {thread.title}
                      </h3>

                      {/* Preview */}
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {thread.preview}
                      </p>

                      {/* Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="font-medium text-gray-700">Par {thread.author}</span>
                          <div className="flex items-center space-x-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{thread.replies}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4" />
                            <span>{thread.views}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{thread.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredThreads.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune discussion trouvée</h3>
            <p className="text-gray-600 mb-6">
              Soyez le premier à poser une question ou démarrer une discussion sur ce cours.
            </p>
            <Button color="success" startContent={<Plus className="w-4 h-4" />}>
              Créer une nouvelle discussion
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}