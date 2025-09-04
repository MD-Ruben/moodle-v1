'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  ArrowLeft,
  Search,
  Plus,
  Play,
  Clock,
  CheckCircle,
  AlertCircle,
  Trophy,
  Target,
  BarChart3,
  Filter,
  Calendar,
  Star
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
  Progress,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  RadioGroup,
  Radio,
  Divider
} from '@nextui-org/react'

interface Quiz {
  id: number
  title: string
  course: string
  instructor: string
  duration: number // minutes
  questions: number
  attempts: number
  maxAttempts: number
  bestScore: number | null
  averageScore: number
  difficulty: 'easy' | 'medium' | 'hard'
  deadline: string
  isCompleted: boolean
  isAvailable: boolean
  description: string
  topics: string[]
}

interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export default function QuizzesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null)
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<{[key: number]: number}>({})
  const [showResults, setShowResults] = useState(false)

  // Mock data - quiz fictifs
  const mockQuizzes: Quiz[] = [
    {
      id: 1,
      title: 'Fondamentaux du Gros Œuvre',
      course: 'Gros Œuvre Fondamental',
      instructor: 'Marie Dubois',
      duration: 30,
      questions: 15,
      attempts: 2,
      maxAttempts: 3,
      bestScore: 85,
      averageScore: 78,
      difficulty: 'medium',
      deadline: '2024-01-25',
      isCompleted: true,
      isAvailable: true,
      description: 'Quiz sur les bases du gros œuvre et les techniques de construction',
      topics: ['fondations', 'maçonnerie', 'béton']
    },
    {
      id: 2,
      title: 'Sécurité sur Chantier - Niveau 1',
      course: 'Sécurité Chantier',
      instructor: 'Pierre Martin',
      duration: 20,
      questions: 12,
      attempts: 0,
      maxAttempts: 2,
      bestScore: null,
      averageScore: 82,
      difficulty: 'easy',
      deadline: '2024-01-30',
      isCompleted: false,
      isAvailable: true,
      description: 'Évaluation des connaissances de base en sécurité',
      topics: ['EPI', 'signalisation', 'procédures']
    },
    {
      id: 3,
      title: 'Management de Projet BTP',
      course: 'Management Projet',
      instructor: 'Sophie Bernard',
      duration: 45,
      questions: 20,
      attempts: 1,
      maxAttempts: 3,
      bestScore: 92,
      averageScore: 75,
      difficulty: 'hard',
      deadline: '2024-02-05',
      isCompleted: true,
      isAvailable: true,
      description: 'Quiz avancé sur la gestion de projets dans le BTP',
      topics: ['planning', 'budget', 'équipes']
    },
    {
      id: 4,
      title: 'Électricité - Installations de Base',
      course: 'Second Œuvre Électricité',
      instructor: 'Jean Leroy',
      duration: 25,
      questions: 10,
      attempts: 0,
      maxAttempts: 3,
      bestScore: null,
      averageScore: 88,
      difficulty: 'medium',
      deadline: '2024-02-10',
      isCompleted: false,
      isAvailable: false,
      description: 'Prérequis : compléter le module 3 du cours',
      topics: ['circuits', 'normes', 'sécurité électrique']
    }
  ]

  // Questions d'exemple pour le quiz
  const sampleQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "Quelle est la résistance minimale du béton pour les fondations ?",
      options: ["C20/25", "C25/30", "C30/37", "C35/45"],
      correctAnswer: 1,
      explanation: "Le béton C25/30 est généralement le minimum requis pour les fondations selon les normes en vigueur."
    },
    {
      id: 2,
      question: "Quel équipement de protection individuelle est obligatoire sur tous les chantiers ?",
      options: ["Gants", "Casque", "Chaussures de sécurité", "Toutes les réponses"],
      correctAnswer: 3,
      explanation: "Le casque, les chaussures de sécurité et les gants font partie des EPI de base obligatoires."
    },
    {
      id: 3,
      question: "Quelle est la première étape d'un projet de construction ?",
      options: ["Terrassement", "Étude de sol", "Coulage des fondations", "Montage des murs"],
      correctAnswer: 1,
      explanation: "L'étude de sol est essentielle pour déterminer la faisabilité et les techniques de fondation."
    }
  ]

  const filterOptions = [
    { key: 'all', label: 'Tous les quiz' },
    { key: 'available', label: 'Disponibles' },
    { key: 'completed', label: 'Terminés' },
    { key: 'pending', label: 'En attente' }
  ]

  const filteredQuizzes = mockQuizzes.filter(quiz => {
    const matchesSearch = 
      quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = 
      selectedFilter === 'all' ||
      (selectedFilter === 'available' && quiz.isAvailable && !quiz.isCompleted) ||
      (selectedFilter === 'completed' && quiz.isCompleted) ||
      (selectedFilter === 'pending' && !quiz.isAvailable)
    
    return matchesSearch && matchesFilter
  })

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'success'
      case 'medium': return 'warning'
      case 'hard': return 'danger'
      default: return 'default'
    }
  }

  const startQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz)
    setCurrentQuestionIndex(0)
    setAnswers({})
    setShowResults(false)
    setIsQuizModalOpen(true)
  }

  const submitQuiz = () => {
    // Calcul du score
    let correct = 0
    sampleQuestions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        correct++
      }
    })
    
    const score = Math.round((correct / sampleQuestions.length) * 100)
    setShowResults(true)
    
    // Simulation de sauvegarde du résultat
    console.log(`Quiz completed with score: ${score}%`)
  }

  const nextQuestion = () => {
    if (currentQuestionIndex < sampleQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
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
                <h1 className="text-2xl font-black text-green-700">Quiz & Évaluations</h1>
                <p className="text-sm font-semibold text-gray-600">Testez vos connaissances</p>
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
                  placeholder="Rechercher un quiz..."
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
          <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <CardBody className="text-center p-4">
              <Trophy className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockQuizzes.filter(q => q.isCompleted).length}</div>
              <div className="text-sm opacity-90">Quiz terminés</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
            <CardBody className="text-center p-4">
              <Target className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">
                {Math.round(mockQuizzes.filter(q => q.bestScore).reduce((acc, q) => acc + (q.bestScore || 0), 0) / mockQuizzes.filter(q => q.bestScore).length) || 0}%
              </div>
              <div className="text-sm opacity-90">Score moyen</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <CardBody className="text-center p-4">
              <Clock className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockQuizzes.filter(q => q.isAvailable && !q.isCompleted).length}</div>
              <div className="text-sm opacity-90">Disponibles</div>
            </CardBody>
          </Card>
          
          <Card className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
            <CardBody className="text-center p-4">
              <AlertCircle className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-bold mb-1">{mockQuizzes.filter(q => !q.isAvailable).length}</div>
              <div className="text-sm opacity-90">En attente</div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Quiz List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredQuizzes.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        quiz.isCompleted ? 'bg-green-500' : 
                        quiz.isAvailable ? 'bg-blue-500' : 'bg-gray-400'
                      } text-white`}>
                        {quiz.isCompleted ? <CheckCircle className="w-6 h-6" /> :
                         quiz.isAvailable ? <Play className="w-6 h-6" /> :
                         <Clock className="w-6 h-6" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{quiz.title}</h3>
                        <p className="text-sm text-gray-600">{quiz.course}</p>
                      </div>
                    </div>
                    <Chip 
                      size="sm" 
                      color={getDifficultyColor(quiz.difficulty)}
                      variant="flat"
                    >
                      {quiz.difficulty === 'easy' ? 'Facile' : 
                       quiz.difficulty === 'medium' ? 'Moyen' : 'Difficile'}
                    </Chip>
                  </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                  <p className="text-gray-600 text-sm mb-4">{quiz.description}</p>
                  
                  {/* Quiz Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{quiz.duration} min</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Target className="w-4 h-4 text-gray-400" />
                      <span>{quiz.questions} questions</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="w-4 h-4 text-gray-400" />
                      <span>Tentatives: {quiz.attempts}/{quiz.maxAttempts}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>Échéance: {quiz.deadline}</span>
                    </div>
                  </div>

                  {/* Score */}
                  {quiz.bestScore !== null && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Meilleur score</span>
                        <span className="font-semibold">{quiz.bestScore}%</span>
                      </div>
                      <Progress 
                        value={quiz.bestScore} 
                        color={quiz.bestScore >= 80 ? 'success' : quiz.bestScore >= 60 ? 'warning' : 'danger'}
                        className="mb-2"
                      />
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {quiz.topics.map((topic, topicIndex) => (
                      <Chip key={topicIndex} size="sm" variant="bordered">
                        {topic}
                      </Chip>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    {quiz.isAvailable ? (
                      <Button
                        color="success"
                        onPress={() => startQuiz(quiz)}
                        startContent={<Play className="w-4 h-4" />}
                        className="flex-1"
                      >
                        {quiz.isCompleted ? 'Refaire' : 'Commencer'}
                      </Button>
                    ) : (
                      <Button
                        variant="bordered"
                        isDisabled
                        className="flex-1"
                      >
                        Non disponible
                      </Button>
                    )}
                    
                    {quiz.isCompleted && (
                      <Button variant="bordered" startContent={<Star className="w-4 h-4" />}>
                        Résultats
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredQuizzes.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun quiz trouvé</h3>
            <p className="text-gray-600">
              Essayez de modifier vos critères de recherche.
            </p>
          </motion.div>
        )}
      </div>

      {/* Quiz Modal */}
      <Modal 
        isOpen={isQuizModalOpen} 
        onClose={() => setIsQuizModalOpen(false)}
        size="4xl"
        scrollBehavior="inside"
        isDismissable={false}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>
                <div className="flex items-center justify-between w-full">
                  <h3 className="text-xl font-bold">{selectedQuiz?.title}</h3>
                  {!showResults && (
                    <Chip variant="bordered">
                      Question {currentQuestionIndex + 1} sur {sampleQuestions.length}
                    </Chip>
                  )}
                </div>
              </ModalHeader>
              
              <ModalBody>
                {!showResults ? (
                  <div className="space-y-6">
                    {/* Progress */}
                    <Progress 
                      value={(currentQuestionIndex + 1) / sampleQuestions.length * 100}
                      color="success"
                      className="mb-4"
                    />
                    
                    {/* Question */}
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <h4 className="text-lg font-semibold mb-4">
                        {sampleQuestions[currentQuestionIndex]?.question}
                      </h4>
                      
                      <RadioGroup
                        value={answers[currentQuestionIndex]?.toString()}
                        onValueChange={(value) => setAnswers({
                          ...answers,
                          [currentQuestionIndex]: parseInt(value)
                        })}
                      >
                        {sampleQuestions[currentQuestionIndex]?.options.map((option, index) => (
                          <Radio key={index} value={index.toString()}>
                            {option}
                          </Radio>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>
                ) : (
                  // Results
                  <div className="text-center space-y-6">
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Trophy className="w-12 h-12 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Quiz terminé !</h3>
                      <p className="text-gray-600">Voici vos résultats :</p>
                    </div>
                    
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="text-4xl font-bold text-green-600 mb-2">
                        {Math.round((Object.values(answers).filter((answer, index) => 
                          answer === sampleQuestions[index]?.correctAnswer
                        ).length / sampleQuestions.length) * 100)}%
                      </div>
                      <p className="text-gray-600">
                        {Object.values(answers).filter((answer, index) => 
                          answer === sampleQuestions[index]?.correctAnswer
                        ).length} / {sampleQuestions.length} réponses correctes
                      </p>
                    </div>
                  </div>
                )}
              </ModalBody>
              
              <ModalFooter>
                {!showResults ? (
                  <div className="flex justify-between w-full">
                    <Button
                      variant="bordered"
                      onPress={previousQuestion}
                      isDisabled={currentQuestionIndex === 0}
                    >
                      Précédent
                    </Button>
                    
                    <div className="flex space-x-2">
                      <Button variant="bordered" onPress={onClose}>
                        Quitter
                      </Button>
                      
                      {currentQuestionIndex === sampleQuestions.length - 1 ? (
                        <Button color="success" onPress={submitQuiz}>
                          Terminer le quiz
                        </Button>
                      ) : (
                        <Button color="primary" onPress={nextQuestion}>
                          Suivant
                        </Button>
                      )}
                    </div>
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