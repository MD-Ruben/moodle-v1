'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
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
  Tag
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
  Divider
} from '@nextui-org/react'

interface ForumThread {
  id: number
  title: string
  author: string
  category: string
  replies: number
  views: number
  likes: number
  lastActivity: string
  isPinned: boolean
  isLocked: boolean
  hasNewPosts: boolean
  preview: string
  tags: string[]
}

export default function GeneralForumPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('recent')

  // Mock data - discussions fictives
  const mockThreads: ForumThread[] = [
    {
      id: 1,
      title: 'Bonnes pratiques pour la sécurité sur chantier',
      author: 'Marie Dubois',
      category: 'Sécurité',
      replies: 24,
      views: 156,
      likes: 18,
      lastActivity: '2h',
      isPinned: true,
      isLocked: false,
      hasNewPosts: true,
      preview: 'Partageons nos expériences et conseils pour maintenir un niveau de sécurité optimal...',
      tags: ['sécurité', 'chantier', 'prévention']
    },
    {
      id: 2,
      title: 'Nouvelles normes de construction 2024',
      author: 'Pierre Martin',
      category: 'Réglementation',
      replies: 31,
      views: 203,
      likes: 25,
      lastActivity: '4h',
      isPinned: true,
      isLocked: false,
      hasNewPosts: false,
      preview: 'Discussion sur les nouvelles réglementations qui entrent en vigueur cette année...',
      tags: ['normes', '2024', 'réglementation']
    },
    {
      id: 3,
      title: 'Retour d\'expérience : projet de rénovation énergétique',
      author: 'Sophie Bernard',
      category: 'Projet',
      replies: 15,
      views: 89,
      likes: 12,
      lastActivity: '1j',
      isPinned: false,
      isLocked: false,
      hasNewPosts: true,
      preview: 'Je partage mon expérience sur un projet de rénovation énergétique complexe...',
      tags: ['rénovation', 'énergie', 'retour-expérience']
    },
    {
      id: 4,
      title: 'Outils digitaux pour le suivi de chantier',
      author: 'Jean Leroy',
      category: 'Technologie',
      replies: 8,
      views: 67,
      likes: 6,
      lastActivity: '2j',
      isPinned: false,
      isLocked: false,
      hasNewPosts: false,
      preview: 'Quels sont vos outils favoris pour digitaliser le suivi de vos chantiers ?',
      tags: ['digital', 'outils', 'suivi']
    },
    {
      id: 5,
      title: 'Formation continue : vos recommandations',
      author: 'Lucas Moreau',
      category: 'Formation',
      replies: 19,
      views: 124,
      likes: 14,
      lastActivity: '3j',
      isPinned: false,
      isLocked: false,
      hasNewPosts: false,
      preview: 'Partagez vos recommandations pour continuer à se former dans le BTP...',
      tags: ['formation', 'continue', 'recommandations']
    }
  ]

  const categories = [
    { key: 'all', label: 'Toutes les catégories' },
    { key: 'Sécurité', label: 'Sécurité' },
    { key: 'Réglementation', label: 'Réglementation' },
    { key: 'Projet', label: 'Projets' },
    { key: 'Technologie', label: 'Technologie' },
    { key: 'Formation', label: 'Formation' }
  ]

  const sortOptions = [
    { key: 'recent', label: 'Plus récents' },
    { key: 'popular', label: 'Plus populaires' },
    { key: 'replies', label: 'Plus de réponses' },
    { key: 'views', label: 'Plus vus' }
  ]

  const filteredThreads = mockThreads.filter(thread => {
    const matchesSearch = 
      thread.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.preview.toLowerCase().includes(searchTerm.toLowerCase()) ||
      thread.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || thread.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Sécurité': return 'danger'
      case 'Réglementation': return 'warning'
      case 'Projet': return 'primary'
      case 'Technologie': return 'secondary'
      case 'Formation': return 'success'
      default: return 'default'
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
              <Link href="/dashboard/student" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-green-700">Forum Général</h1>
                <p className="text-sm font-semibold text-gray-600">Discussions de la communauté</p>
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
                  placeholder="Rechercher dans les discussions..."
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

              {/* Category Filter */}
              <Select
                placeholder="Catégorie"
                selectedKeys={[selectedCategory]}
                onSelectionChange={(keys) => setSelectedCategory(Array.from(keys)[0] as string)}
                className="min-w-[200px]"
                variant="bordered"
                startContent={<Filter className="w-4 h-4 text-gray-400" />}
              >
                {categories.map((category) => (
                  <SelectItem key={category.key} value={category.key}>
                    {category.label}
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

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold mb-1">{filteredThreads.length}</div>
              <div className="text-sm opacity-90">Discussions</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold mb-1">
                {formatNumber(filteredThreads.reduce((sum, thread) => sum + thread.replies, 0))}
              </div>
              <div className="text-sm opacity-90">Réponses</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold mb-1">
                {formatNumber(filteredThreads.reduce((sum, thread) => sum + thread.views, 0))}
              </div>
              <div className="text-sm opacity-90">Vues</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardBody className="text-center p-4">
              <div className="text-2xl font-bold mb-1">156</div>
              <div className="text-sm opacity-90">Membres actifs</div>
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
                    {/* Avatar */}
                    <Avatar 
                      name={thread.author.split(' ').map(n => n[0]).join('')}
                      className="bg-green-600 text-white flex-shrink-0"
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {thread.isPinned && <Pin className="w-4 h-4 text-green-500" />}
                          <Chip 
                            size="sm" 
                            color={getCategoryColor(thread.category)}
                            variant="flat"
                          >
                            {thread.category}
                          </Chip>
                          {thread.hasNewPosts && (
                            <Chip size="sm" color="success" variant="flat">Nouveau</Chip>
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

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {thread.tags.map((tag, tagIndex) => (
                          <Chip 
                            key={tagIndex}
                            size="sm" 
                            variant="bordered"
                            startContent={<Tag className="w-3 h-3" />}
                          >
                            {tag}
                          </Chip>
                        ))}
                      </div>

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
                            <span>{formatNumber(thread.views)}</span>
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
              Essayez de modifier vos critères de recherche ou commencez une nouvelle discussion.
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