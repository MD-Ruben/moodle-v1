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
  Filter,
  Send,
  User,
  X,
  Check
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
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  useDisclosure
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

interface Contact {
  id: string
  name: string
  role: string
  avatar?: string
}

export default function InboxPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedMessages, setSelectedMessages] = useState<number[]>([])
  const {isOpen, onOpenChange} = useDisclosure()
  const [newMessage, setNewMessage] = useState({
    recipients: [] as Contact[],
    selectedRecipient: '',
    subject: '',
    message: '',
    priority: 'normal',
    attachments: [] as File[]
  })
  const [isSending, setIsSending] = useState(false)
  const [expandedMessage, setExpandedMessage] = useState<number | null>(null)
  const [replyText, setReplyText] = useState('')
  const [isSubmittingReply, setIsSubmittingReply] = useState(false)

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

  // Mock data - contacts fictifs
  const mockContacts: Contact[] = [
    { id: '1', name: 'Marie Dubois', role: 'Instructeur - Gros Œuvre' },
    { id: '2', name: 'Pierre Martin', role: 'Instructeur - Sécurité' },
    { id: '3', name: 'Sophie Bernard', role: 'Instructeur - Management' },
    { id: '4', name: 'Jean Leroy', role: 'Instructeur - Électricité' },
    { id: '5', name: 'Administration ES BTP', role: 'Administration' },
    { id: '6', name: 'Support Technique', role: 'Support' }
  ]

  const priorityOptions = [
    { key: 'low', label: 'Faible' },
    { key: 'normal', label: 'Normal' },
    { key: 'high', label: 'Urgent' }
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

  const addRecipient = () => {
    if (newMessage.selectedRecipient) {
      const contact = mockContacts.find(c => c.id === newMessage.selectedRecipient)
      if (contact && !newMessage.recipients.find(r => r.id === contact.id)) {
        setNewMessage({
          ...newMessage,
          recipients: [...newMessage.recipients, contact],
          selectedRecipient: ''
        })
      }
    }
  }

  const removeRecipient = (contactId: string) => {
    setNewMessage({
      ...newMessage,
      recipients: newMessage.recipients.filter(r => r.id !== contactId)
    })
  }

  const handleFileAttachment = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newAttachments = Array.from(files)
      setNewMessage({
        ...newMessage,
        attachments: [...newMessage.attachments, ...newAttachments]
      })
    }
  }

  const removeAttachment = (index: number) => {
    setNewMessage({
      ...newMessage,
      attachments: newMessage.attachments.filter((_, i) => i !== index)
    })
  }

  const handleSendMessage = async () => {
    if (!newMessage.recipients.length || !newMessage.subject.trim() || !newMessage.message.trim()) {
      return
    }

    setIsSending(true)
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSending(false)
    
    // Reset form and close modal
    setNewMessage({
      recipients: [],
      selectedRecipient: '',
      subject: '',
      message: '',
      priority: 'normal',
      attachments: []
    })
    onOpenChange()
  }

  const isMessageFormValid = newMessage.recipients.length > 0 && newMessage.subject.trim() && newMessage.message.trim()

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
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">{mockMessages.length}</div>
              <div className="text-sm opacity-90 font-medium">Total messages</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <MailOpen className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">{mockMessages.filter(m => !m.isRead).length}</div>
              <div className="text-sm opacity-90 font-medium">Non lus</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">{mockMessages.filter(m => m.isStarred).length}</div>
              <div className="text-sm opacity-90 font-medium">Favoris</div>
            </CardBody>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-xl hover:shadow-2xl transition-shadow duration-300">
            <CardBody className="text-center p-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Paperclip className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold mb-2">{mockMessages.filter(m => m.hasAttachment).length}</div>
              <div className="text-sm opacity-90 font-medium">Avec pièces jointes</div>
            </CardBody>
          </Card>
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
                className={`transition-all duration-300 hover:shadow-xl ${
                  !message.isRead ? 'border-l-4 border-l-green-500 bg-gradient-to-r from-green-50/50 to-transparent' : ''
                } ${
                  selectedMessages.includes(message.id) ? 'ring-2 ring-green-500 bg-gradient-to-r from-green-100/70 to-transparent' : ''
                } bg-white/90 backdrop-blur-sm border border-white/50 ${
                  expandedMessage === message.id ? 'shadow-xl' : 'hover:scale-[1.01]'
                }`}
              >
                <CardBody className="p-6">
                  <div className="flex items-center space-x-4">
                    {/* Avatar */}
                    <div className="relative flex-shrink-0">
                      <Avatar 
                        name={message.sender.split(' ').map(n => n[0]).join('')}
                        className="bg-gradient-to-br from-green-600 to-green-700 text-white shadow-lg"
                        size="lg"
                      />
                      {!message.isRead && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
                      )}
                    </div>

                    {/* Message Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center space-x-2">
                          <h3 className={`font-bold truncate text-lg ${!message.isRead ? 'text-gray-900' : 'text-gray-700'}`}>
                            {message.sender}
                          </h3>
                          {message.priority === 'high' && (
                            <Chip size="sm" color="danger" variant="flat">Urgent</Chip>
                          )}
                        </div>
                        <div className="flex items-center space-x-3">
                          {message.hasAttachment && (
                            <Chip size="sm" color="primary" variant="flat" startContent={<Paperclip className="w-3 h-3" />}>
                              Pièce jointe
                            </Chip>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleStar(message.id)
                            }}
                            className={`p-2 hover:bg-gray-100 rounded-lg transition-colors ${
                              message.isStarred ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 hover:text-yellow-500'
                            }`}
                          >
                            <Star className={`w-5 h-5 ${message.isStarred ? 'fill-current' : ''}`} />
                          </button>
                          <Button
                            size="sm"
                            variant="flat"
                            color="primary"
                            startContent={<Reply className="w-4 h-4" />}
                            onPress={() => setExpandedMessage(expandedMessage === message.id ? null : message.id)}
                            className="hover:bg-blue-100 transition-colors duration-300"
                          >
                            Répondre
                          </Button>
                        </div>
                      </div>
                      
                      <h4 className={`font-semibold mb-2 truncate text-base ${!message.isRead ? 'text-gray-900' : 'text-gray-600'}`}>
                        {message.subject}
                      </h4>
                      
                      <p className={`text-sm line-clamp-2 ${!message.isRead ? 'text-gray-700' : 'text-gray-500'}`}>
                        {message.preview}
                      </p>
                    </div>

                    {/* Status Indicator */}
                    <div className="flex flex-col items-center space-y-2">
                      {!message.isRead ? (
                        <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                      ) : (
                        <MailOpen className="w-5 h-5 text-gray-400" />
                      )}
                      <div className="text-xs text-gray-400 font-medium">
                        {message.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* Reply Section - Only show when message is expanded */}
                  {expandedMessage === message.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="flex items-start space-x-4">
                        <Avatar 
                          name="Vous"
                          className="bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg"
                          size="md"
                        />
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-xl p-4 mb-3">
                            <Textarea
                              placeholder="Tapez votre réponse ici..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              variant="flat"
                              minRows={3}
                              classNames={{
                                input: "bg-transparent",
                                inputWrapper: "bg-transparent shadow-none"
                              }}
                            />
                          </div>
                          <div className="flex justify-between items-center">
                            <div className="text-sm text-gray-500">
                              Répondre à "{message.subject}"
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="flat"
                                onPress={() => {
                                  setExpandedMessage(null)
                                  setReplyText('')
                                }}
                              >
                                Annuler
                              </Button>
                              <Button
                                size="sm"
                                color="primary"
                                onPress={async () => {
                                  if (!replyText.trim()) return
                                  setIsSubmittingReply(true)
                                  // Simulation d'envoi
                                  await new Promise(resolve => setTimeout(resolve, 1000))
                                  console.log('Reply sent:', { messageId: message.id, reply: replyText })
                                  setReplyText('')
                                  setExpandedMessage(null)
                                  setIsSubmittingReply(false)
                                }}
                                isDisabled={!replyText.trim()}
                                isLoading={isSubmittingReply}
                                startContent={!isSubmittingReply && <Send className="w-4 h-4" />}
                                className="bg-gradient-to-r from-green-600 to-green-700 text-white"
                              >
                                {isSubmittingReply ? 'Envoi...' : 'Répondre'}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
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
            <p className="text-gray-500">
              Aucun message ne correspond à vos critères de recherche.
            </p>
          </motion.div>
        )}
      </div>

      {/* Modal for composing new message */}
      <Modal 
        isOpen={isOpen} 
        onOpenChange={onOpenChange}
        placement="top-center"
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h2 className="text-xl font-bold">Nouveau message</h2>
                <p className="text-sm text-gray-600">Composer et envoyer un message</p>
              </ModalHeader>
              <ModalBody className="gap-6">
                <div className="space-y-6">
                  {/* Destinataires */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">
                      Destinataires *
                    </label>
                    
                    {/* Selected Recipients */}
                    {newMessage.recipients.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {newMessage.recipients.map((recipient) => (
                          <Chip
                            key={recipient.id}
                            onClose={() => removeRecipient(recipient.id)}
                            variant="flat"
                            color="success"
                            avatar={
                              <Avatar 
                                name={recipient.name.split(' ').map(n => n[0]).join('')}
                                className="bg-gradient-to-br from-green-600 to-green-700 text-white"
                                size="sm"
                              />
                            }
                          >
                            {recipient.name}
                          </Chip>
                        ))}
                      </div>
                    )}

                    {/* Add Recipient */}
                    <div className="flex gap-3">
                      <Select
                        placeholder="Sélectionner un destinataire..."
                        selectedKeys={newMessage.selectedRecipient ? [newMessage.selectedRecipient] : []}
                        onSelectionChange={(keys) => setNewMessage({...newMessage, selectedRecipient: Array.from(keys)[0] as string})}
                        className="flex-1"
                        variant="bordered"
                        startContent={<User className="w-4 h-4 text-gray-400" />}
                      >
                        {mockContacts
                          .filter(contact => !newMessage.recipients.find(r => r.id === contact.id))
                          .map((contact) => (
                            <SelectItem key={contact.id} value={contact.id}>
                              <div className="flex items-center space-x-3">
                                <Avatar 
                                  name={contact.name.split(' ').map(n => n[0]).join('')}
                                  className="bg-gradient-to-br from-green-600 to-green-700 text-white"
                                  size="sm"
                                />
                                <div>
                                  <div className="font-medium">{contact.name}</div>
                                  <div className="text-sm text-gray-500">{contact.role}</div>
                                </div>
                              </div>
                            </SelectItem>
                          ))}
                      </Select>
                      <Button
                        color="success"
                        variant="bordered"
                        onPress={addRecipient}
                        isDisabled={!newMessage.selectedRecipient}
                        startContent={<Plus className="w-4 h-4" />}
                        className="border-green-600 text-green-600 hover:bg-green-50 transition-all duration-300"
                      >
                        Ajouter
                      </Button>
                    </div>
                  </div>

                  {/* Sujet et Priorité */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2">
                      <Input
                        label="Sujet"
                        placeholder="Entrez le sujet de votre message..."
                        value={newMessage.subject}
                        onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                        variant="bordered"
                        isRequired
                      />
                    </div>
                    <div>
                      <Select
                        label="Priorité"
                        selectedKeys={[newMessage.priority]}
                        onSelectionChange={(keys) => setNewMessage({...newMessage, priority: Array.from(keys)[0] as string})}
                        variant="bordered"
                      >
                        {priorityOptions.map((option) => (
                          <SelectItem key={option.key} value={option.key}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </Select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <Textarea
                      label="Message"
                      placeholder="Tapez votre message ici..."
                      value={newMessage.message}
                      onChange={(e) => setNewMessage({...newMessage, message: e.target.value})}
                      variant="bordered"
                      minRows={6}
                      isRequired
                    />
                  </div>

                  {/* Attachments */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-semibold text-gray-700">
                        Pièces jointes
                      </label>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          multiple
                          onChange={handleFileAttachment}
                          className="hidden"
                        />
                        <Button
                          as="span"
                          variant="bordered"
                          startContent={<Paperclip className="w-4 h-4" />}
                          className="border-gray-300 hover:border-green-400 hover:text-green-600 transition-all duration-300"
                        >
                          Ajouter un fichier
                        </Button>
                      </label>
                    </div>

                    {newMessage.attachments.length > 0 && (
                      <div className="space-y-2">
                        {newMessage.attachments.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 p-3 rounded-xl border border-gray-200">
                            <div className="flex items-center space-x-3">
                              <Paperclip className="w-4 h-4 text-gray-400" />
                              <span className="text-sm font-medium">{file.name}</span>
                              <span className="text-xs text-gray-500">
                                ({(file.size / 1024).toFixed(1)} KB)
                              </span>
                            </div>
                            <Button
                              size="sm"
                              variant="light"
                              color="danger"
                              onPress={() => removeAttachment(index)}
                              isIconOnly
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Info box */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <h4 className="font-medium text-blue-900 mb-2">Conseils pour un bon message :</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Utilisez un sujet clair et descriptif</li>
                      <li>• Structurez votre message pour une meilleure lisibilité</li>
                      <li>• Vérifiez vos destinataires avant l'envoi</li>
                      <li>• Ajoutez une priorité si nécessaire</li>
                    </ul>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <div className="flex justify-between items-center w-full">
                  <div className="text-sm text-gray-500">
                    {newMessage.recipients.length > 0 && (
                      <span>Message à {newMessage.recipients.length} destinataire{newMessage.recipients.length > 1 ? 's' : ''}</span>
                    )}
                  </div>
                  <div className="flex space-x-3">
                    <Button 
                      color="danger" 
                      variant="flat" 
                      onPress={onClose}
                    >
                      Annuler
                    </Button>
                    <Button
                      color="success"
                      onPress={handleSendMessage}
                      isDisabled={!isMessageFormValid}
                      isLoading={isSending}
                      startContent={!isSending && <Send className="w-4 h-4" />}
                      className="bg-gradient-to-r from-green-600 to-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {isSending ? 'Envoi en cours...' : 'Envoyer le message'}
                    </Button>
                  </div>
                </div>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}