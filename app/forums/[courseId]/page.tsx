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
  Progress,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  useDisclosure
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
  const {isOpen, onOpen, onOpenChange} = useDisclosure()
  const [newDiscussion, setNewDiscussion] = useState({
    title: '',
    content: '',
    type: 'discussion',
    moduleNumber: ''
  })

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
        return { color: 'primary' as const, label: 'Question', icon: '?' }
      case 'discussion':
        return { color: 'success' as const, label: 'Discussion', icon: '💬' }
      case 'announcement':
        return { color: 'warning' as const, label: 'Annonce', icon: '📢' }
      default:
        return { color: 'default' as const, label: type, icon: '●' }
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
              <Button 
                color="success" 
                startContent={<Plus className="w-4 h-4" />}
                onPress={onOpen}
                className="bg-gradient-to-r from-green-600 to-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
              >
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
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">{filteredThreads.length}</div>
              <div className="text-sm opacity-90 font-medium">Discussions</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">?</span>
              </div>
              <div className="text-3xl font-bold mb-2">
                {filteredThreads.filter(t => t.type === 'question').length}
              </div>
              <div className="text-sm opacity-90 font-medium">Questions</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">
                {filteredThreads.filter(t => t.type === 'question' && !t.isSolved).length}
              </div>
              <div className="text-sm opacity-90 font-medium">Non résolues</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">
                {filteredThreads.filter(t => t.hasNewPosts).length}
              </div>
              <div className="text-sm opacity-90 font-medium">Nouveaux posts</div>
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
                className={`cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${
                  thread.hasNewPosts ? 'border-l-4 border-l-green-500 bg-gradient-to-r from-green-50/50 to-transparent' : ''
                } bg-white/90 backdrop-blur-sm border border-white/50 w-full`}
                isPressable
              >
                <CardBody className="p-6">
                  <div className="flex items-start space-x-4">
                    {/* Type Icon */}
                    <div className={`relative w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg ${
                      thread.type === 'question' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                      thread.type === 'discussion' ? 'bg-gradient-to-br from-green-500 to-green-600' :
                      'bg-gradient-to-br from-orange-500 to-orange-600'
                    }`}>
                      {getTypeConfig(thread.type).icon}
                      {thread.hasNewPosts && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
                      )}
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
                      <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-green-600 transition-colors leading-tight">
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
            <Button 
              color="success" 
              startContent={<Plus className="w-4 h-4" />}
              onPress={onOpen}
              className="bg-gradient-to-r from-green-600 to-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Créer une nouvelle discussion
            </Button>
          </motion.div>
        )}
      </div>

      {/* Modal for creating new discussion */}
      <Modal 
        isOpen={isOpen} 
        onOpenChange={onOpenChange}
        placement="top-center"
        size="3xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h2 className="text-xl font-bold">Créer une nouvelle discussion</h2>
                <p className="text-sm text-gray-600">Partagez vos questions ou idées avec la classe</p>
              </ModalHeader>
              <ModalBody className="gap-6">
                <div className="space-y-6">
                  {/* Type Selection */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Type de discussion</label>
                    <Select
                      selectedKeys={[newDiscussion.type]}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string
                        setNewDiscussion({...newDiscussion, type: selectedKey})
                      }}
                      variant="bordered"
                      placeholder="Sélectionnez un type"
                    >
                      <SelectItem key="question" value="question">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center text-white text-sm font-bold">
                            ?
                          </div>
                          <div>
                            <div className="font-medium">Question</div>
                            <div className="text-xs text-gray-500">Posez une question au sujet du cours</div>
                          </div>
                        </div>
                      </SelectItem>
                      <SelectItem key="discussion" value="discussion">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center text-white text-sm">
                            💬
                          </div>
                          <div>
                            <div className="font-medium">Discussion</div>
                            <div className="text-xs text-gray-500">Démarrez une conversation générale</div>
                          </div>
                        </div>
                      </SelectItem>
                    </Select>
                  </div>

                  {/* Module Number */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Module lié (optionnel)</label>
                    <Select
                      selectedKeys={newDiscussion.moduleNumber ? [newDiscussion.moduleNumber] : []}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string
                        setNewDiscussion({...newDiscussion, moduleNumber: selectedKey})
                      }}
                      variant="bordered"
                      placeholder="Choisir un module"
                    >
                      {Array.from({length: courseInfo.totalModules}, (_, i) => (
                        <SelectItem key={`${i + 1}`} value={`${i + 1}`}>
                          Module {i + 1}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>

                  {/* Title */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Titre *</label>
                    <Input
                      placeholder="Entrez un titre descriptif pour votre discussion"
                      variant="bordered"
                      value={newDiscussion.title}
                      onChange={(e) => setNewDiscussion({...newDiscussion, title: e.target.value})}
                      className="w-full"
                    />
                  </div>

                  {/* Content */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">Contenu *</label>
                    <Textarea
                      placeholder="Décrivez votre question ou sujet de discussion en détail..."
                      variant="bordered"
                      value={newDiscussion.content}
                      onChange={(e) => setNewDiscussion({...newDiscussion, content: e.target.value})}
                      minRows={6}
                      className="w-full"
                    />
                  </div>

                  {/* Tips */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Conseils pour une bonne discussion :</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Soyez précis et descriptif dans votre titre</li>
                      <li>• Fournissez suffisamment de contexte dans le contenu</li>
                      <li>• Respectez les autres participants</li>
                      <li>• Si c'est une question, mentionnez ce que vous avez déjà essayé</li>
                    </ul>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="danger" 
                  variant="flat" 
                  onPress={onClose}
                >
                  Annuler
                </Button>
                <Button 
                  color="primary" 
                  onPress={() => {
                    // Here you would typically save the discussion
                    console.log('Creating discussion:', newDiscussion)
                    // Reset form
                    setNewDiscussion({
                      title: '',
                      content: '',
                      type: 'discussion',
                      moduleNumber: ''
                    })
                    onClose()
                  }}
                  className="bg-green-600 text-white"
                  isDisabled={!newDiscussion.title.trim() || !newDiscussion.content.trim()}
                >
                  Publier la discussion
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}