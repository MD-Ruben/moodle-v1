'use client'

import { useState } from 'react'
import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  Button,
  Input,
  Textarea,
  Select,
  SelectItem,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Progress,
  Avatar,
  Divider
} from '@nextui-org/react'
import { 
  BookOpen,
  Upload,
  Save,
  Eye,
  Edit,
  Plus,
  Clock,
  Users,
  Star,
  Play,
  Download,
  Share,
  X
} from 'lucide-react'

interface Course {
  id: number
  title: string
  description: string
  category: string
  instructor: string
  duration: string
  students: number
  rating: number
  progress: number
  thumbnail: string
  level: string
  modules: number
  nextLesson: string
  status: string
  lastUpdated: string
}

interface CourseModalProps {
  isOpen: boolean
  onClose: () => void
  mode: 'create' | 'edit' | 'view'
  course?: Course
}

export default function CourseModal({ isOpen, onClose, mode, course }: CourseModalProps) {
  const [formData, setFormData] = useState({
    title: course?.title || '',
    description: course?.description || '',
    category: course?.category || '',
    level: course?.level || '',
    duration: course?.duration || '',
    objectives: [''],
    modules: [{ title: '', description: '', duration: '' }]
  })

  const categories = [
    { key: 'gros-oeuvre', label: 'Gros Œuvre' },
    { key: 'second-oeuvre', label: 'Second Œuvre' },
    { key: 'genie-civil', label: 'Génie Civil' },
    { key: 'securite', label: 'Sécurité' },
    { key: 'management', label: 'Management' },
    { key: 'installation', label: 'Installation' }
  ]

  const levels = [
    { key: 'debutant', label: 'Débutant' },
    { key: 'intermediaire', label: 'Intermédiaire' },
    { key: 'avance', label: 'Avancé' },
    { key: 'expert', label: 'Expert' }
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    if (mode === 'create') {
      alert('Cours créé avec succès !')
    } else if (mode === 'edit') {
      alert('Cours modifié avec succès !')
    }
    onClose()
  }

  const getTitle = () => {
    switch (mode) {
      case 'create': return 'Créer un nouveau cours'
      case 'edit': return 'Modifier le cours'
      case 'view': return course?.title || 'Détails du cours'
      default: return 'Cours'
    }
  }

  const getIcon = () => {
    switch (mode) {
      case 'create': return <Plus className="w-5 h-5" />
      case 'edit': return <Edit className="w-5 h-5" />
      case 'view': return <Eye className="w-5 h-5" />
      default: return <BookOpen className="w-5 h-5" />
    }
  }

  const addModule = () => {
    handleInputChange('modules', [
      ...formData.modules,
      { title: '', description: '', duration: '' }
    ])
  }

  const removeModule = (index: number) => {
    const newModules = formData.modules.filter((_, i) => i !== index)
    handleInputChange('modules', newModules)
  }

  const updateModule = (index: number, field: string, value: string) => {
    const newModules = [...formData.modules]
    newModules[index] = { ...newModules[index], [field]: value }
    handleInputChange('modules', newModules)
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="5xl"
      scrollBehavior="inside"
      className="max-h-[90vh]"
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                  {getIcon()}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{getTitle()}</h3>
                  {mode === 'view' && course && (
                    <p className="text-sm text-gray-600">Par {course.instructor}</p>
                  )}
                </div>
              </div>
            </ModalHeader>

            <ModalBody>
              {mode === 'view' && course ? (
                // Vue détaillée du cours
                <div className="space-y-6">
                  {/* En-tête du cours */}
                  <Card>
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <Chip color="success" variant="flat">{course.category}</Chip>
                        <Chip variant="flat">{course.level}</Chip>
                      </div>
                    </CardHeader>
                    <CardBody className="pt-0">
                      <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                      <p className="text-gray-600 mb-4">{course.description}</p>
                      
                      <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{course.students} étudiants</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-current text-yellow-400" />
                          <span>{course.rating}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.modules} modules</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button color="success" startContent={<Play className="w-4 h-4" />}>
                          Continuer le cours
                        </Button>
                        <Button variant="bordered" startContent={<Download className="w-4 h-4" />}>
                          Télécharger
                        </Button>
                        <Button variant="bordered" startContent={<Share className="w-4 h-4" />}>
                          Partager
                        </Button>
                      </div>
                    </CardBody>
                  </Card>

                  {/* Progression */}
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold">Votre progression</h4>
                    </CardHeader>
                    <CardBody>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progression globale</span>
                          <span className="font-semibold">{course.progress}%</span>
                        </div>
                        <Progress 
                          value={course.progress} 
                          color="success" 
                          className="max-w-full"
                        />
                        {course.nextLesson && (
                          <p className="text-sm text-gray-600 mt-2">
                            <span className="font-semibold">Prochaine leçon:</span> {course.nextLesson}
                          </p>
                        )}
                      </div>
                    </CardBody>
                  </Card>

                  {/* Informations détaillées */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader>
                        <h4 className="font-bold">Informations du cours</h4>
                      </CardHeader>
                      <CardBody className="pt-0">
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dernière mise à jour:</span>
                            <span className="font-semibold">{course.lastUpdated}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Statut:</span>
                            <Chip 
                              size="sm" 
                              color={course.status === 'active' ? 'success' : 'default'}
                              variant="flat"
                            >
                              {course.status === 'active' ? 'Actif' : 'Inactif'}
                            </Chip>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Certificat:</span>
                            <Chip size="sm" color="success" variant="flat">Disponible</Chip>
                          </div>
                        </div>
                      </CardBody>
                    </Card>

                    <Card>
                      <CardHeader>
                        <h4 className="font-bold">Instructeur</h4>
                      </CardHeader>
                      <CardBody className="pt-0">
                        <div className="flex items-center gap-3">
                          <Avatar 
                            name={course.instructor.split(' ').map(n => n[0]).join('')}
                            className="bg-green-600 text-white"
                          />
                          <div>
                            <p className="font-semibold">{course.instructor}</p>
                            <p className="text-sm text-gray-600">Instructeur certifié</p>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </div>
              ) : (
                // Formulaire de création/édition
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input
                        label="Titre du cours"
                        placeholder="Ex: Gros Œuvre Fondamental"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        isRequired
                      />

                      <div className="grid grid-cols-2 gap-4">
                        <Select
                          label="Catégorie"
                          placeholder="Sélectionner..."
                          selectedKeys={formData.category ? [formData.category] : []}
                          onSelectionChange={(keys) => {
                            const selectedKey = Array.from(keys)[0] as string
                            handleInputChange('category', selectedKey)
                          }}
                          isRequired
                        >
                          {categories.map((category) => (
                            <SelectItem key={category.key} value={category.key}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </Select>

                        <Select
                          label="Niveau"
                          placeholder="Sélectionner..."
                          selectedKeys={formData.level ? [formData.level] : []}
                          onSelectionChange={(keys) => {
                            const selectedKey = Array.from(keys)[0] as string
                            handleInputChange('level', selectedKey)
                          }}
                          isRequired
                        >
                          {levels.map((level) => (
                            <SelectItem key={level.key} value={level.key}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>

                      <Input
                        label="Durée estimée"
                        placeholder="Ex: 45h"
                        value={formData.duration}
                        onChange={(e) => handleInputChange('duration', e.target.value)}
                        startContent={<Clock className="w-4 h-4 text-gray-400" />}
                      />
                    </div>

                    <div className="space-y-4">
                      <Textarea
                        label="Description"
                        placeholder="Décrivez le contenu et les objectifs de votre cours..."
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        minRows={4}
                        isRequired
                      />

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Image de couverture</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors cursor-pointer">
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600">Cliquez pour télécharger</p>
                          <p className="text-xs text-gray-500">PNG, JPG jusqu'à 2MB</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Divider />

                  {/* Modules du cours */}
                  <Card>
                    <CardHeader>
                      <h4 className="font-bold">Modules du cours</h4>
                    </CardHeader>
                    <CardBody className="space-y-3">
                      {formData.modules.map((module, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-600 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <Input
                            placeholder={`Module ${index + 1} - Titre`}
                            value={module.title}
                            onChange={(e) => updateModule(index, 'title', e.target.value)}
                            className="flex-1"
                          />
                          {formData.modules.length > 1 && (
                            <Button
                              isIconOnly
                              color="danger"
                              variant="light"
                              onPress={() => removeModule(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        color="success"
                        variant="flat"
                        startContent={<Plus className="w-4 h-4" />}
                        onPress={addModule}
                        className="w-fit"
                      >
                        Ajouter un module
                      </Button>
                    </CardBody>
                  </Card>
                </div>
              )}
            </ModalBody>

            <ModalFooter>
              <Button 
                color="danger" 
                variant="light" 
                onPress={onClose}
              >
                {mode === 'view' ? 'Fermer' : 'Annuler'}
              </Button>
              {mode !== 'view' && (
                <Button 
                  color="success" 
                  onPress={handleSubmit}
                  startContent={<Save className="w-4 h-4" />}
                >
                  {mode === 'create' ? 'Créer le cours' : 'Sauvegarder'}
                </Button>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}