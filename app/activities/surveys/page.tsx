'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Search,
  BarChart3,
  PieChart,
  Users,
  CheckCircle,
  Clock,
  Eye,
  Filter,
  TrendingUp,
  MessageCircle,
  Star,
  AlertCircle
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
  RadioGroup,
  Radio,
  Checkbox,
  Textarea,
  Divider
} from '@nextui-org/react'

interface Survey {
  id: number
  title: string
  course: string
  instructor: string
  description: string
  type: 'feedback' | 'evaluation' | 'satisfaction' | 'research'
  status: 'active' | 'completed' | 'closed'
  startDate: string
  endDate: string
  responses: number
  totalParticipants: number
  isAnonymous: boolean
  estimatedTime: number // minutes
  questions: SurveyQuestion[]
}

interface SurveyQuestion {
  id: number
  type: 'single-choice' | 'multiple-choice' | 'text' | 'rating' | 'yes-no'
  question: string
  options?: string[]
  required: boolean
  maxRating?: number
}

interface SurveyResponse {
  [questionId: number]: string | string[] | number
}

export default function SurveysPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedSurvey, setSurvey] = useState<Survey | null>(null)
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false)
  const [responses, setResponses] = useState<SurveyResponse>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)

  // Mock data - sondages fictifs
  const mockSurveys: Survey[] = [
    {
      id: 1,
      title: 'Évaluation du cours Gros Œuvre',
      course: 'Gros Œuvre Fondamental',
      instructor: 'Marie Dubois',
      description: 'Votre avis sur la qualité du cours, les supports pédagogiques et la méthode d\'enseignement.',
      type: 'evaluation',
      status: 'active',
      startDate: '2024-01-15',
      endDate: '2024-01-30',
      responses: 18,
      totalParticipants: 25,
      isAnonymous: true,
      estimatedTime: 5,
      questions: [
        {
          id: 1,
          type: 'rating',
          question: 'Comment évaluez-vous la clarté du cours ?',
          required: true,
          maxRating: 5
        },
        {
          id: 2,
          type: 'single-choice',
          question: 'Le rythme du cours vous convient-il ?',
          options: ['Trop lent', 'Parfait', 'Trop rapide'],
          required: true
        },
        {
          id: 3,
          type: 'multiple-choice',
          question: 'Quels aspects du cours appréciez-vous le plus ?',
          options: ['Supports visuels', 'Exercices pratiques', 'Explications détaillées', 'Exemples concrets'],
          required: false
        },
        {
          id: 4,
          type: 'text',
          question: 'Suggestions d\'amélioration',
          required: false
        }
      ]
    },
    {
      id: 2,
      title: 'Satisfaction formation Sécurité',
      course: 'Sécurité Chantier',
      instructor: 'Pierre Martin',
      description: 'Enquête de satisfaction sur la formation en sécurité sur chantier.',
      type: 'satisfaction',
      status: 'completed',
      startDate: '2024-01-01',
      endDate: '2024-01-15',
      responses: 22,
      totalParticipants: 22,
      isAnonymous: true,
      estimatedTime: 3,
      questions: [
        {
          id: 1,
          type: 'rating',
          question: 'Satisfaction globale de la formation',
          required: true,
          maxRating: 10
        },
        {
          id: 2,
          type: 'yes-no',
          question: 'Recommanderiez-vous cette formation ?',
          required: true
        }
      ]
    },
    {
      id: 3,
      title: 'Besoins en formation continue',
      course: 'Général',
      instructor: 'Administration ES BTP',
      description: 'Identifiez vos besoins en formation pour l\'année prochaine.',
      type: 'research',
      status: 'active',
      startDate: '2024-01-10',
      endDate: '2024-02-10',
      responses: 45,
      totalParticipants: 156,
      isAnonymous: false,
      estimatedTime: 8,
      questions: [
        {
          id: 1,
          type: 'multiple-choice',
          question: 'Dans quels domaines souhaiteriez-vous vous former ?',
          options: ['BIM/Modélisation 3D', 'Énergies renouvelables', 'Construction durable', 'Management d\'équipe', 'Nouvelles technologies'],
          required: true
        },
        {
          id: 2,
          type: 'single-choice',
          question: 'Préférez-vous les formations en ligne ou en présentiel ?',
          options: ['En ligne uniquement', 'Présentiel uniquement', 'Format mixte', 'Aucune préférence'],
          required: true
        }
      ]
    },
    {
      id: 4,
      title: 'Retour sur le projet final',
      course: 'Management Projet',
      instructor: 'Sophie Bernard',
      description: 'Votre expérience avec le projet de fin de formation.',
      type: 'feedback',
      status: 'closed',
      startDate: '2023-12-01',
      endDate: '2023-12-15',
      responses: 15,
      totalParticipants: 15,
      isAnonymous: false,
      estimatedTime: 7,
      questions: [
        {
          id: 1,
          type: 'rating',
          question: 'Difficulté du projet final',
          required: true,
          maxRating: 5
        }
      ]
    }
  ]

  const filterOptions = [
    { key: 'all', label: 'Tous les sondages' },
    { key: 'active', label: 'Actifs' },
    { key: 'completed', label: 'Terminés' },
    { key: 'closed', label: 'Fermés' }
  ]

  const typeOptions = [
    { key: 'all', label: 'Tous les types' },
    { key: 'feedback', label: 'Retour d\'expérience' },
    { key: 'evaluation', label: 'Évaluation' },
    { key: 'satisfaction', label: 'Satisfaction' },
    { key: 'research', label: 'Enquête' }
  ]

  const filteredSurveys = mockSurveys.filter(survey => {
    const matchesSearch = 
      survey.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      survey.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      survey.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' || survey.status === selectedFilter
    
    return matchesSearch && matchesFilter
  })

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return { color: 'success', label: 'Actif', icon: CheckCircle }
      case 'completed':
        return { color: 'primary', label: 'Terminé', icon: Eye }
      case 'closed':
        return { color: 'default', label: 'Fermé', icon: Clock }
      default:
        return { color: 'default', label: status, icon: AlertCircle }
    }
  }

  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'feedback':
        return { color: 'primary', label: 'Retour', icon: '💬' }
      case 'evaluation':
        return { color: 'warning', label: 'Évaluation', icon: '📊' }
      case 'satisfaction':
        return { color: 'success', label: 'Satisfaction', icon: '⭐' }
      case 'research':
        return { color: 'secondary', label: 'Enquête', icon: '🔍' }
      default:
        return { color: 'default', label: type, icon: '📋' }
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const getResponseRate = (responses: number, total: number) => {
    return Math.round((responses / total) * 100)
  }

  const openSurvey = (survey: Survey) => {
    setSurvey(survey)
    setResponses({})
    setShowResults(false)
    setIsSurveyModalOpen(true)
  }

  const submitSurvey = async () => {
    setIsSubmitting(true)
    
    // Simulation d'envoi
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setShowResults(true)
    
    // Simulation de sauvegarde
    console.log('Survey submitted:', {
      surveyId: selectedSurvey?.id,
      responses
    })
  }

  const handleResponseChange = (questionId: number, value: any) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const renderQuestion = (question: SurveyQuestion) => {
    switch (question.type) {
      case 'single-choice':
        return (
          <RadioGroup
            value={responses[question.id] as string}
            onValueChange={(value) => handleResponseChange(question.id, value)}
          >
            {question.options?.map((option, index) => (
              <Radio key={index} value={option}>
                {option}
              </Radio>
            ))}
          </RadioGroup>
        )
      
      case 'multiple-choice':
        return (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <Checkbox
                key={index}
                isSelected={(responses[question.id] as string[] || []).includes(option)}
                onValueChange={(checked) => {
                  const currentValues = responses[question.id] as string[] || []
                  if (checked) {
                    handleResponseChange(question.id, [...currentValues, option])
                  } else {
                    handleResponseChange(question.id, currentValues.filter(v => v !== option))
                  }
                }}
              >
                {option}
              </Checkbox>
            ))}
          </div>
        )
      
      case 'text':
        return (
          <Textarea
            placeholder="Votre réponse..."
            value={responses[question.id] as string || ''}
            onChange={(e) => handleResponseChange(question.id, e.target.value)}
            minRows={3}
          />
        )
      
      case 'rating':
        return (
          <div className="flex space-x-2">
            {Array.from({ length: question.maxRating || 5 }, (_, i) => (
              <Button
                key={i}
                variant={responses[question.id] === i + 1 ? 'solid' : 'bordered'}
                color={responses[question.id] === i + 1 ? 'success' : 'default'}
                onPress={() => handleResponseChange(question.id, i + 1)}
                className="w-12 h-12"
              >
                {i + 1}
              </Button>
            ))}
          </div>
        )
      
      case 'yes-no':
        return (
          <RadioGroup
            value={responses[question.id] as string}
            onValueChange={(value) => handleResponseChange(question.id, value)}
            orientation="horizontal"
          >
            <Radio value="yes">Oui</Radio>
            <Radio value="no">Non</Radio>
          </RadioGroup>
        )
      
      default:
        return null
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
                <h1 className="text-2xl font-black text-green-700">Sondages & Enquêtes</h1>
                <p className="text-sm font-semibold text-gray-600">Partagez votre opinion</p>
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
                  placeholder="Rechercher un sondage..."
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
                placeholder="Statut"
                selectedKeys={[selectedFilter]}
                onSelectionChange={(keys) => setSelectedFilter(Array.from(keys)[0] as string)}
                className="min-w-[160px]"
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
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="text-center p-4">
              <CheckCircle className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSurveys.filter(s => s.status === 'active').length}</div>
              <div className="text-sm opacity-90">Actifs</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardBody className="text-center p-4">
              <Users className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">
                {Math.round(mockSurveys.reduce((acc, s) => acc + getResponseRate(s.responses, s.totalParticipants), 0) / mockSurveys.length)}%
              </div>
              <div className="text-sm opacity-90">Taux de réponse</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardBody className="text-center p-4">
              <BarChart3 className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSurveys.filter(s => s.status === 'completed').length}</div>
              <div className="text-sm opacity-90">Terminés</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardBody className="text-center p-4">
              <TrendingUp className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockSurveys.reduce((acc, s) => acc + s.responses, 0)}</div>
              <div className="text-sm opacity-90">Total réponses</div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Surveys List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredSurveys.map((survey, index) => (
            <motion.div
              key={survey.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                        survey.status === 'active' ? 'bg-green-500' :
                        survey.status === 'completed' ? 'bg-blue-500' :
                        'bg-gray-500'
                      }`}>
                        {getTypeConfig(survey.type).icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{survey.title}</h3>
                        <p className="text-sm text-gray-600">{survey.course}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Chip 
                        size="sm" 
                        color={getStatusConfig(survey.status).color}
                        variant="flat"
                      >
                        {getStatusConfig(survey.status).label}
                      </Chip>
                      <Chip 
                        size="sm" 
                        color={getTypeConfig(survey.type).color}
                        variant="bordered"
                      >
                        {getTypeConfig(survey.type).label}
                      </Chip>
                    </div>
                  </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                  <p className="text-gray-600 text-sm mb-4">{survey.description}</p>
                  
                  {/* Survey Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <div className="font-medium text-gray-700">Période</div>
                      <div className="text-gray-600">
                        {formatDate(survey.startDate)} - {formatDate(survey.endDate)}
                      </div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-700">Durée estimée</div>
                      <div className="text-gray-600">{survey.estimatedTime} min</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-700">Réponses</div>
                      <div className="text-gray-600">{survey.responses}/{survey.totalParticipants}</div>
                    </div>
                    <div>
                      <div className="font-medium text-gray-700">Anonymat</div>
                      <div className="text-gray-600">{survey.isAnonymous ? 'Anonyme' : 'Nominatif'}</div>
                    </div>
                  </div>

                  {/* Response Rate */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Taux de participation</span>
                      <span className="font-semibold">{getResponseRate(survey.responses, survey.totalParticipants)}%</span>
                    </div>
                    <Progress 
                      value={getResponseRate(survey.responses, survey.totalParticipants)}
                      color={getResponseRate(survey.responses, survey.totalParticipants) >= 80 ? 'success' : 
                             getResponseRate(survey.responses, survey.totalParticipants) >= 60 ? 'warning' : 'danger'}
                      className="mb-2"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    {survey.status === 'active' && (
                      <Button
                        color="success"
                        onPress={() => openSurvey(survey)}
                        startContent={<MessageCircle className="w-4 h-4" />}
                        className="flex-1"
                      >
                        Répondre
                      </Button>
                    )}
                    
                    {survey.status === 'completed' && (
                      <Button
                        color="primary"
                        variant="bordered"
                        startContent={<BarChart3 className="w-4 h-4" />}
                        className="flex-1"
                      >
                        Voir résultats
                      </Button>
                    )}
                    
                    {survey.status === 'closed' && (
                      <Button
                        variant="bordered"
                        isDisabled
                        className="flex-1"
                      >
                        Fermé
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSurveys.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PieChart className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun sondage trouvé</h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche.
            </p>
          </motion.div>
        )}
      </div>

      {/* Survey Modal */}
      <Modal 
        isOpen={isSurveyModalOpen} 
        onClose={() => setIsSurveyModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-xl font-bold">{selectedSurvey?.title}</h3>
                  {selectedSurvey?.isAnonymous && (
                    <Chip size="sm" color="primary" variant="flat">
                      Anonyme
                    </Chip>
                  )}
                </div>
              </ModalHeader>
              
              <ModalBody>
                {!showResults ? (
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-600">{selectedSurvey?.description}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Temps estimé : {selectedSurvey?.estimatedTime} minutes
                      </p>
                    </div>

                    {selectedSurvey?.questions.map((question, index) => (
                      <div key={question.id} className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium mb-3">
                              {question.question}
                              {question.required && <span className="text-red-500 ml-1">*</span>}
                            </h4>
                            {renderQuestion(question)}
                          </div>
                        </div>
                        {index < selectedSurvey.questions.length - 1 && (
                          <Divider className="my-4" />
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center space-y-6">
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Merci pour votre participation !</h3>
                      <p className="text-gray-600">Vos réponses ont été enregistrées avec succès.</p>
                    </div>
                    
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <p className="text-gray-600">
                        Votre contribution aidera à améliorer la qualité de nos formations.
                      </p>
                    </div>
                  </div>
                )}
              </ModalBody>
              
              <ModalFooter>
                {!showResults ? (
                  <div className="flex space-x-2">
                    <Button variant="bordered" onPress={onClose}>
                      Annuler
                    </Button>
                    <Button 
                      color="success" 
                      onPress={submitSurvey}
                      isLoading={isSubmitting}
                    >
                      {isSubmitting ? 'Envoi...' : 'Soumettre'}
                    </Button>
                  </div>
                ) : (
                  <Button color="success" onPress={onClose}>
                    Fermer
                  </Button>
                )}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}