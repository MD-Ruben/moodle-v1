'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Search,
  Plus,
  Mail,
  MailOpen,
  Star,
  Archive,
  Trash2,
  Reply,
  Forward,
  Paperclip,
  Clock,
  Filter
} from 'lucide-react'
import { 
  Input,
  Button,
  Card,
  CardBody,
  CardHeader,
  Avatar,
  Chip,
  Select,
  SelectItem,
  Divider
} from '@nextui-org/react'

interface Message {
  id: number
  sender: string
  subject: string
  preview: string
  timestamp: string
  isRead: boolean
  isStarred: boolean
  hasAttachment: boolean
  priority: 'high' | 'normal' | 'low'
  avatar?: string
}

export default function InboxPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedMessages, setSelectedMessages] = useState<number[]>([])

  // Mock data - messages fictifs
  const mockMessages: Message[] = [
    {
      id: 1,
      sender: 'Marie Dubois',
      subject: 'Nouveau cours disponible - Gros Œuvre Avancé',
      preview: 'Bonjour, je vous informe qu\'un nouveau module de formation est maintenant disponible...',
      timestamp: '10:30',
      isRead: false,
      isStarred: true,
      hasAttachment: true,
      priority: 'high'
    },
    {
      id: 2,
      sender: 'Pierre Martin',
      subject: 'Évaluation du cours Sécurité Chantier',
      preview: 'Félicitations pour votre excellent travail dans le module de sécurité. Votre note...',
      timestamp: '09:15',
      isRead: true,
      isStarred: false,
      hasAttachment: false,
      priority: 'normal'
    },
    {
      id: 3,
      sender: 'Sophie Bernard',
      subject: 'Rappel: Session de visioconférence demain',
      preview: 'N\'oubliez pas notre session de formation en ligne prévue demain à 14h00...',
      timestamp: 'Hier',
      isRead: false,
      isStarred: false,
      hasAttachment: false,
      priority: 'high'
    },
    {
      id: 4,
      sender: 'Jean Leroy',
      subject: 'Ressources complémentaires - Électricité',
      preview: 'Vous trouverez en pièce jointe des documents supplémentaires pour approfondir...',
      timestamp: 'Hier',
      isRead: true,
      isStarred: true,
      hasAttachment: true,
      priority: 'normal'
    },
    {
      id: 5,
      sender: 'Administration ES BTP',
      subject: 'Mise à jour des conditions d\'utilisation',
      preview: 'Nous avons mis à jour nos conditions d\'utilisation de la plateforme...',
      timestamp: '2 jours',
      isRead: true,
      isStarred: false,
      hasAttachment: false,
      priority: 'low'
    }
  ]

  const filterOptions = [
    { key: 'all', label: 'Tous les messages' },
    { key: 'unread', label: 'Non lus' },
    { key: 'starred', label: 'Favoris' },
    { key: 'attachments', label: 'Avec pièces jointes' }
  ]

  const filteredMessages = mockMessages.filter(message => {
    const matchesSearch = 
      message.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.preview.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' ||
      (selectedFilter === 'unread' && !message.isRead) ||
      (selectedFilter === 'starred' && message.isStarred) ||
      (selectedFilter === 'attachments' && message.hasAttachment)
    
    return matchesSearch && matchesFilter
  })

  const toggleMessageSelection = (messageId: number) => {
    setSelectedMessages(prev => 
      prev.includes(messageId) 
        ? prev.filter(id => id !== messageId)
        : [...prev, messageId]
    )
  }

  const toggleStar = (messageId: number) => {
    // Simulation - dans une vraie app, cela ferait un appel API
    console.log(`Toggle star for message ${messageId}`)
  }

  const deleteMessages = () => {
    // Simulation de suppression
    console.log(`Delete messages: ${selectedMessages}`)
    setSelectedMessages([])
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'low': return 'default'
      default: return 'primary'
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
                <h1 className="text-2xl font-black text-green-700">Messages</h1>
                <p className="text-sm font-semibold text-gray-600">Boîte de réception</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Link href="/messaging/send">
                <Button color="success" startContent={<Plus className="w-4 h-4" />}>
                  Nouveau message
                </Button>
              </Link>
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
                  placeholder="Rechercher dans les messages..."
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

            {/* Actions */}
            {selectedMessages.length > 0 && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="bordered"
                  onPress={deleteMessages}
                  startContent={<Trash2 className="w-4 h-4" />}
                >
                  Supprimer ({selectedMessages.length})
                </Button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Messages Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              <span className="font-semibold">{filteredMessages.length}</span> message{filteredMessages.length > 1 ? 's' : ''}
              {selectedFilter !== 'all' && (
                <span className="ml-2">
                  · {filterOptions.find(f => f.key === selectedFilter)?.label}
                </span>
              )}
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>{mockMessages.filter(m => !m.isRead).length} non lu{mockMessages.filter(m => !m.isRead).length > 1 ? 's' : ''}</span>
              <span>{mockMessages.filter(m => m.isStarred).length} favori{mockMessages.filter(m => m.isStarred).length > 1 ? 's' : ''}</span>
            </div>
          </div>
        </motion.div>

        {/* Messages List */}
        <div className="space-y-3">
          {filteredMessages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  !message.isRead ? 'border-l-4 border-l-green-500 bg-green-50/30' : ''
                } ${
                  selectedMessages.includes(message.id) ? 'ring-2 ring-green-500 bg-green-50' : ''
                }`}
                isPressable
                onPress={() => toggleMessageSelection(message.id)}
              >
                <CardBody className="p-4">
                  <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <Avatar 
                      name={message.sender.split(' ').map(n => n[0]).join('')}
                      className="bg-green-600 text-white flex-shrink-0"
                    />

                    {/* Message Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <h3 className={`font-semibold truncate ${!message.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                            {message.sender}
                          </h3>
                          {message.priority === 'high' && (
                            <Chip size="sm" color="danger" variant="flat">Urgent</Chip>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500">
                          <span className="text-sm">{message.timestamp}</span>
                          {message.hasAttachment && <Paperclip className="w-4 h-4" />}
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleStar(message.id)
                            }}
                            className={`p-1 hover:bg-gray-100 rounded transition-colors ${
                              message.isStarred ? 'text-yellow-500' : 'text-gray-400'
                            }`}
                          >
                            <Star className={`w-4 h-4 ${message.isStarred ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                      
                      <h4 className={`font-medium mb-1 truncate ${!message.isRead ? 'text-gray-900' : 'text-gray-600'}`}>
                        {message.subject}
                      </h4>
                      
                      <p className={`text-sm truncate ${!message.isRead ? 'text-gray-700' : 'text-gray-500'}`}>
                        {message.preview}
                      </p>
                    </div>

                    {/* Status Indicator */}
                    <div className="flex items-center space-x-2">
                      {!message.isRead ? (
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      ) : (
                        <MailOpen className="w-4 h-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMessages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun message trouvé</h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou vos filtres.
            </p>
            <Link href="/messaging/send">
              <Button color="success" startContent={<Plus className="w-4 h-4" />}>
                Envoyer votre premier message
              </Button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}