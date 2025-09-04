'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Search,
  Upload,
  Download,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  Paperclip,
  Eye,
  Edit,
  Filter,
  Star,
  MessageSquare
} from 'lucide-react'
import { 
  Input,
  Button,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Select,
  SelectItem,
  Progress,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Textarea,
  Divider
} from '@nextui-org/react'

interface Assignment {
  id: number
  title: string
  course: string
  instructor: string
  description: string
  dueDate: string
  submittedDate: string | null
  status: 'pending' | 'submitted' | 'graded' | 'overdue'
  grade: number | null
  maxGrade: number
  feedback: string | null
  attachments: string[]
  submissionType: 'file' | 'text' | 'both'
  estimatedTime: number // hours
  difficulty: 'easy' | 'medium' | 'hard'
}

interface Submission {
  text: string
  files: File[]
}

export default function AssignmentsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null)
  const [isSubmissionModalOpen, setIsSubmissionModalOpen] = useState(false)
  const [submission, setSubmission] = useState<Submission>({ text: '', files: [] })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Mock data - devoirs fictifs
  const mockAssignments: Assignment[] = [
    {
      id: 1,
      title: 'Rapport d\'analyse : Étude de sol',
      course: 'Gros Œuvre Fondamental',
      instructor: 'Marie Dubois',
      description: 'Analysez les données d\'étude de sol fournies et rédigez un rapport technique de 3-5 pages incluant vos recommandations pour les fondations.',
      dueDate: '2024-01-28T23:59:00',
      submittedDate: '2024-01-25T14:30:00',
      status: 'graded',
      grade: 16,
      maxGrade: 20,
      feedback: 'Excellent travail ! Analyse précise et recommandations pertinentes. Attention aux unités dans les calculs.',
      attachments: ['etude-sol-donnees.pdf', 'template-rapport.docx'],
      submissionType: 'both',
      estimatedTime: 4,
      difficulty: 'medium'
    },
    {
      id: 2,
      title: 'Quiz pratique : Sécurité EPI',
      course: 'Sécurité Chantier',
      instructor: 'Pierre Martin',
      description: 'Photographiez 5 situations sur un chantier (réel ou simulé) et identifiez les EPI requis pour chaque situation.',
      dueDate: '2024-02-02T18:00:00',
      submittedDate: null,
      status: 'pending',
      grade: null,
      maxGrade: 15,
      feedback: null,
      attachments: ['consignes-epi.pdf'],
      submissionType: 'file',
      estimatedTime: 2,
      difficulty: 'easy'
    },
    {
      id: 3,
      title: 'Projet : Planning de chantier',
      course: 'Management Projet',
      instructor: 'Sophie Bernard',
      description: 'Créez un planning détaillé pour un projet de construction d\'une maison individuelle. Utilisez MS Project ou équivalent.',
      dueDate: '2024-02-10T23:59:00',
      submittedDate: null,
      status: 'pending',
      grade: null,
      maxGrade: 25,
      feedback: null,
      attachments: ['cahier-charges.pdf', 'plans-architecture.pdf'],
      submissionType: 'file',
      estimatedTime: 8,
      difficulty: 'hard'
    },
    {
      id: 4,
      title: 'Exercice : Calcul de section de câbles',
      course: 'Second Œuvre Électricité',
      instructor: 'Jean Leroy',
      description: 'Résolvez les 10 exercices de calcul de section de câbles électriques. Montrez vos calculs détaillés.',
      dueDate: '2024-01-20T23:59:00',
      submittedDate: null,
      status: 'overdue',
      grade: null,
      maxGrade: 20,
      feedback: null,
      attachments: ['exercices-calculs.pdf'],
      submissionType: 'both',
      estimatedTime: 3,
      difficulty: 'medium'
    }
  ]

  const filterOptions = [
    { key: 'all', label: 'Tous les devoirs' },
    { key: 'pending', label: 'À faire' },
    { key: 'submitted', label: 'Soumis' },
    { key: 'graded', label: 'Notés' },
    { key: 'overdue', label: 'En retard' }
  ]

  const filteredAssignments = mockAssignments.filter(assignment => {
    const matchesSearch = 
      assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' || assignment.status === selectedFilter
    
    return matchesSearch && matchesFilter
  })

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return { color: 'warning', label: 'À faire', icon: Clock }
      case 'submitted':
        return { color: 'primary', label: 'Soumis', icon: CheckCircle }
      case 'graded':
        return { color: 'success', label: 'Noté', icon: Star }
      case 'overdue':
        return { color: 'danger', label: 'En retard', icon: AlertTriangle }
      default:
        return { color: 'default', label: status, icon: FileText }
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'success'
      case 'medium': return 'warning'
      case 'hard': return 'danger'
      default: return 'default'
    }
  }

  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diff = date.getTime() - now.getTime()
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    
    if (days < 0) return `En retard de ${Math.abs(days)} jour${Math.abs(days) > 1 ? 's' : ''}`
    if (days === 0) return 'Aujourd\'hui'
    if (days === 1) return 'Demain'
    return `Dans ${days} jours`
  }

  const openSubmissionModal = (assignment: Assignment) => {
    setSelectedAssignment(assignment)
    setSubmission({ text: '', files: [] })
    setIsSubmissionModalOpen(true)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      setSubmission(prev => ({
        ...prev,
        files: [...prev.files, ...Array.from(files)]
      }))
    }
  }

  const removeFile = (index: number) => {
    setSubmission(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }))
  }

  const submitAssignment = async () => {
    setIsSubmitting(true)
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmissionModalOpen(false)
    
    // Simulation de mise à jour du statut
    console.log('Assignment submitted:', {
      assignmentId: selectedAssignment?.id,
      text: submission.text,
      files: submission.files.map(f => f.name)
    })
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
                <h1 className="text-2xl font-black text-green-700">Devoirs & Projets</h1>
                <p className="text-sm font-semibold text-gray-600">Gérez vos soumissions</p>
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
                  placeholder="Rechercher un devoir..."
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
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardBody className="text-center p-4">
              <Clock className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockAssignments.filter(a => a.status === 'pending').length}</div>
              <div className="text-sm opacity-90">À faire</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardBody className="text-center p-4">
              <CheckCircle className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockAssignments.filter(a => a.status === 'submitted').length}</div>
              <div className="text-sm opacity-90">Soumis</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="text-center p-4">
              <Star className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockAssignments.filter(a => a.status === 'graded').length}</div>
              <div className="text-sm opacity-90">Notés</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
            <CardBody className="text-center p-4">
              <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockAssignments.filter(a => a.status === 'overdue').length}</div>
              <div className="text-sm opacity-90">En retard</div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Assignments List */}
        <div className="space-y-6">
          {filteredAssignments.map((assignment, index) => (
            <motion.div
              key={assignment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white ${
                        assignment.status === 'pending' ? 'bg-orange-500' :
                        assignment.status === 'submitted' ? 'bg-blue-500' :
                        assignment.status === 'graded' ? 'bg-green-500' :
                        'bg-red-500'
                      }`}>
                        {React.createElement(getStatusConfig(assignment.status).icon, { className: "w-6 h-6" })}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{assignment.title}</h3>
                        <p className="text-sm text-gray-600">{assignment.course} • {assignment.instructor}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Chip 
                        size="sm" 
                        color={getStatusConfig(assignment.status).color}
                        variant="flat"
                      >
                        {getStatusConfig(assignment.status).label}
                      </Chip>
                      <Chip 
                        size="sm" 
                        color={getDifficultyColor(assignment.difficulty)}
                        variant="bordered"
                      >
                        {assignment.difficulty === 'easy' ? 'Facile' : 
                         assignment.difficulty === 'medium' ? 'Moyen' : 'Difficile'}
                      </Chip>
                    </div>
                  </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                  <p className="text-gray-600 mb-4">{assignment.description}</p>
                  
                  {/* Assignment Info */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="font-medium">Échéance</div>
                        <div className={`${assignment.status === 'overdue' ? 'text-red-600' : 'text-gray-600'}`}>
                          {formatDueDate(assignment.dueDate)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="font-medium">Temps estimé</div>
                        <div className="text-gray-600">{assignment.estimatedTime}h</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="font-medium">Note</div>
                        <div className="text-gray-600">
                          {assignment.grade !== null ? `${assignment.grade}/${assignment.maxGrade}` : `/${assignment.maxGrade}`}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Paperclip className="w-4 h-4 text-gray-400" />
                      <div>
                        <div className="font-medium">Pièces jointes</div>
                        <div className="text-gray-600">{assignment.attachments.length}</div>
                      </div>
                    </div>
                  </div>

                  {/* Grade Progress */}
                  {assignment.grade !== null && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Note obtenue</span>
                        <span className="font-semibold">{assignment.grade}/{assignment.maxGrade}</span>
                      </div>
                      <Progress 
                        value={(assignment.grade / assignment.maxGrade) * 100}
                        color={assignment.grade >= assignment.maxGrade * 0.8 ? 'success' : 
                               assignment.grade >= assignment.maxGrade * 0.6 ? 'warning' : 'danger'}
                        className="mb-2"
                      />
                    </div>
                  )}

                  {/* Feedback */}
                  {assignment.feedback && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                      <div className="flex items-start space-x-2">
                        <MessageSquare className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <div className="font-medium text-green-800 mb-1">Commentaire de l'instructeur</div>
                          <p className="text-green-700 text-sm">{assignment.feedback}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Attachments */}
                  {assignment.attachments.length > 0 && (
                    <div className="mb-4">
                      <div className="font-medium text-gray-700 mb-2">Documents fournis</div>
                      <div className="flex flex-wrap gap-2">
                        {assignment.attachments.map((file, fileIndex) => (
                          <Button
                            key={fileIndex}
                            size="sm"
                            variant="bordered"
                            startContent={<Download className="w-3 h-3" />}
                          >
                            {file}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <Divider className="my-4" />

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    {(assignment.status === 'pending' || assignment.status === 'overdue') && (
                      <Button
                        color="success"
                        onPress={() => openSubmissionModal(assignment)}
                        startContent={<Upload className="w-4 h-4" />}
                      >
                        Soumettre
                      </Button>
                    )}
                    
                    {assignment.status === 'submitted' && (
                      <Button
                        color="primary"
                        variant="bordered"
                        startContent={<Edit className="w-4 h-4" />}
                      >
                        Modifier
                      </Button>
                    )}
                    
                    {assignment.status === 'graded' && (
                      <Button
                        variant="bordered"
                        startContent={<Eye className="w-4 h-4" />}
                      >
                        Voir détails
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAssignments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun devoir trouvé</h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche.
            </p>
          </motion.div>
        )}
      </div>

      {/* Submission Modal */}
      <Modal 
        isOpen={isSubmissionModalOpen} 
        onClose={() => setIsSubmissionModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <h3 className="text-xl font-bold">Soumettre : {selectedAssignment?.title}</h3>
              </ModalHeader>
              
              <ModalBody>
                <div className="space-y-6">
                  {/* Assignment Info */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Description du devoir</h4>
                    <p className="text-gray-600 text-sm">{selectedAssignment?.description}</p>
                  </div>

                  {/* Text Submission */}
                  {(selectedAssignment?.submissionType === 'text' || selectedAssignment?.submissionType === 'both') && (
                    <div>
                      <label className="block font-medium mb-2">Réponse textuelle</label>
                      <Textarea
                        placeholder="Tapez votre réponse ici..."
                        value={submission.text}
                        onChange={(e) => setSubmission(prev => ({ ...prev, text: e.target.value }))}
                        minRows={6}
                        variant="bordered"
                      />
                    </div>
                  )}

                  {/* File Upload */}
                  {(selectedAssignment?.submissionType === 'file' || selectedAssignment?.submissionType === 'both') && (
                    <div>
                      <label className="block font-medium mb-2">Fichiers</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 mb-2">Glissez vos fichiers ici ou cliquez pour sélectionner</p>
                        <label className="cursor-pointer">
                          <input
                            type="file"
                            multiple
                            onChange={handleFileUpload}
                            className="hidden"
                          />
                          <Button variant="bordered">
                            Choisir des fichiers
                          </Button>
                        </label>
                      </div>

                      {/* File List */}
                      {submission.files.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {submission.files.map((file, index) => (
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
                                onPress={() => removeFile(index)}
                              >
                                Supprimer
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </ModalBody>
              
              <ModalFooter>
                <Button variant="bordered" onPress={onClose}>
                  Annuler
                </Button>
                <Button 
                  color="success" 
                  onPress={submitAssignment}
                  isLoading={isSubmitting}
                  isDisabled={
                    (selectedAssignment?.submissionType === 'text' && !submission.text.trim()) ||
                    (selectedAssignment?.submissionType === 'file' && submission.files.length === 0) ||
                    (selectedAssignment?.submissionType === 'both' && !submission.text.trim() && submission.files.length === 0)
                  }
                >
                  {isSubmitting ? 'Soumission...' : 'Soumettre'}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}