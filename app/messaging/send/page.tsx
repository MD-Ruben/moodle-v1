'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Send,
  Paperclip,
  User,
  Users,
  X,
  Plus,
  Check
} from 'lucide-react'
import { 
  Input,
  Button,
  Card,
  CardBody,
  Textarea,
  Select,
  SelectItem,
  Chip,
  Avatar,
  Divider
} from '@nextui-org/react'

interface Contact {
  id: string
  name: string
  role: string
  avatar?: string
}

export default function SendMessagePage() {
  const [recipients, setRecipients] = useState<Contact[]>([])
  const [selectedRecipient, setSelectedRecipient] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [priority, setPriority] = useState('normal')
  const [attachments, setAttachments] = useState<File[]>([])
  const [isSending, setIsSending] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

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

  const addRecipient = () => {
    if (selectedRecipient) {
      const contact = mockContacts.find(c => c.id === selectedRecipient)
      if (contact && !recipients.find(r => r.id === contact.id)) {
        setRecipients([...recipients, contact])
        setSelectedRecipient('')
      }
    }
  }

  const removeRecipient = (contactId: string) => {
    setRecipients(recipients.filter(r => r.id !== contactId))
  }

  const handleFileAttachment = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newAttachments = Array.from(files)
      setAttachments([...attachments, ...newAttachments])
    }
  }

  const removeAttachment = (index: number) => {
    setAttachments(attachments.filter((_, i) => i !== index))
  }

  const handleSend = async () => {
    if (!recipients.length || !subject.trim() || !message.trim()) {
      return
    }

    setIsSending(true)
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSending(false)
    setShowSuccess(true)
    
    // Reset form after success
    setTimeout(() => {
      setRecipients([])
      setSubject('')
      setMessage('')
      setPriority('normal')
      setAttachments([])
      setShowSuccess(false)
    }, 3000)
  }

  const isFormValid = recipients.length > 0 && subject.trim() && message.trim()

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Message envoyé !</h2>
          <p className="text-gray-600 mb-8">Votre message a été envoyé avec succès.</p>
          <Link href="/messaging/inbox">
            <Button color="success">
              Retour à la boîte de réception
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/messaging/inbox" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-2xl font-black text-green-700">Nouveau Message</h1>
                <p className="text-sm font-semibold text-gray-600">Composer un message</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-xl border border-white/50">
            <CardBody className="p-8">
              {/* Destinataires */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Destinataires *
                </label>
                
                {/* Selected Recipients */}
                {recipients.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {recipients.map((recipient) => (
                      <Chip
                        key={recipient.id}
                        onClose={() => removeRecipient(recipient.id)}
                        variant="flat"
                        color="success"
                        avatar={
                          <Avatar 
                            name={recipient.name.split(' ').map(n => n[0]).join('')}
                            className="bg-green-600 text-white"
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
                    selectedKeys={selectedRecipient ? [selectedRecipient] : []}
                    onSelectionChange={(keys) => setSelectedRecipient(Array.from(keys)[0] as string)}
                    className="flex-1"
                    variant="bordered"
                    startContent={<User className="w-4 h-4 text-gray-400" />}
                  >
                    {mockContacts
                      .filter(contact => !recipients.find(r => r.id === contact.id))
                      .map((contact) => (
                        <SelectItem key={contact.id} value={contact.id}>
                          <div className="flex items-center space-x-3">
                            <Avatar 
                              name={contact.name.split(' ').map(n => n[0]).join('')}
                              className="bg-green-600 text-white"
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
                    isDisabled={!selectedRecipient}
                    startContent={<Plus className="w-4 h-4" />}
                  >
                    Ajouter
                  </Button>
                </div>
              </div>

              <Divider className="my-6" />

              {/* Sujet et Priorité */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                  <Input
                    label="Sujet"
                    placeholder="Entrez le sujet de votre message..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    variant="bordered"
                    isRequired
                  />
                </div>
                <div>
                  <Select
                    label="Priorité"
                    selectedKeys={[priority]}
                    onSelectionChange={(keys) => setPriority(Array.from(keys)[0] as string)}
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
              <div className="mb-6">
                <Textarea
                  label="Message"
                  placeholder="Tapez votre message ici..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  variant="bordered"
                  minRows={8}
                  isRequired
                />
              </div>

              {/* Attachments */}
              <div className="mb-6">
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
                    >
                      Ajouter un fichier
                    </Button>
                  </label>
                </div>

                {attachments.length > 0 && (
                  <div className="space-y-2">
                    {attachments.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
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

              <Divider className="my-6" />

              {/* Actions */}
              <div className="flex justify-between items-center">
                <div className="text-sm text-gray-500">
                  {recipients.length > 0 && (
                    <span>Message à {recipients.length} destinataire{recipients.length > 1 ? 's' : ''}</span>
                  )}
                </div>
                <div className="flex space-x-3">
                  <Link href="/messaging/inbox">
                    <Button variant="bordered">
                      Annuler
                    </Button>
                  </Link>
                  <Button
                    color="success"
                    onPress={handleSend}
                    isDisabled={!isFormValid}
                    isLoading={isSending}
                    startContent={!isSending && <Send className="w-4 h-4" />}
                  >
                    {isSending ? 'Envoi en cours...' : 'Envoyer'}
                  </Button>
                </div>
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}