'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  Search,
  Filter,
  Grid,
  List,
  BookOpen,
  Users,
  Clock,
  Star,
  Play,
  Plus,
  Eye,
  Edit,
  Calendar,
  Award,
  TrendingUp
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { 
  Input,
  Select,
  SelectItem,
  Button,
  ButtonGroup
} from '@nextui-org/react'
import CourseModal from '../../components/CourseModals'

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('recent')
  const [modalState, setModalState] = useState({
    isOpen: false,
    mode: 'view' as 'create' | 'edit' | 'view',
    course: null as any
  })

  const openModal = (mode: 'create' | 'edit' | 'view', course?: any) => {
    setModalState({
      isOpen: true,
      mode,
      course: course || null
    })
  }

  const closeModal = () => {
    setModalState({
      isOpen: false,
      mode: 'view',
      course: null
    })
  }

  // Mock data
  const courses = [
    {
      id: 1,
      title: 'Gros Œuvre Fondamental',
      description: 'Apprenez les bases essentielles du gros œuvre dans la construction BTP',
      category: 'Construction',
      instructor: 'Marie Dubois',
      duration: '45h',
      students: 124,
      rating: 4.8,
      progress: 78,
      thumbnail: '/logo.png',
      level: 'Débutant',
      price: 'Gratuit',
      status: 'active',
      lastUpdated: '2024-01-15',
      modules: 12,
      nextLesson: 'Fondations en béton armé'
    },
    {
      id: 2,
      title: 'Sécurité sur Chantier Avancée',
      description: 'Maîtrisez les protocoles de sécurité et la gestion des risques',
      category: 'Sécurité',
      instructor: 'Pierre Martin',
      duration: '32h',
      students: 89,
      rating: 4.9,
      progress: 65,
      thumbnail: '/logo.png',
      level: 'Intermédiaire',
      price: 'Gratuit',
      status: 'active',
      lastUpdated: '2024-01-12',
      modules: 8,
      nextLesson: 'EPI et équipements'
    },
    {
      id: 3,
      title: 'Management de Projet BTP',
      description: 'Développez vos compétences en gestion de projets de construction',
      category: 'Management',
      instructor: 'Sophie Bernard',
      duration: '28h',
      students: 67,
      rating: 4.7,
      progress: 42,
      thumbnail: '/logo.png',
      level: 'Avancé',
      price: 'Gratuit',
      status: 'active',
      lastUpdated: '2024-01-10',
      modules: 10,
      nextLesson: 'Planification et scheduling'
    },
    {
      id: 4,
      title: 'Second Œuvre - Électricité',
      description: 'Installation électrique dans le bâtiment et normes en vigueur',
      category: 'Installation',
      instructor: 'Jean Leroy',
      duration: '38h',
      students: 156,
      rating: 4.6,
      progress: 89,
      thumbnail: '/logo.png',
      level: 'Intermédiaire',
      price: 'Gratuit',
      status: 'active',
      lastUpdated: '2024-01-08',
      modules: 14,
      nextLesson: 'Tableaux électriques'
    }
  ]

  const categories = [
    { value: 'all', label: 'Tous les cours' },
    { value: 'Construction', label: 'Construction' },
    { value: 'Sécurité', label: 'Sécurité' },
    { value: 'Management', label: 'Management' },
    { value: 'Installation', label: 'Installation' }
  ]

  const sortOptions = [
    { value: 'recent', label: 'Plus récents' },
    { value: 'popular', label: 'Plus populaires' },
    { value: 'rating', label: 'Mieux notés' },
    { value: 'alphabetical', label: 'Alphabétique' }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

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
              <div className="relative">
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={50}
                  height={50}
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-700">Mes Cours</h1>
                <p className="text-sm font-semibold text-gray-600">Explorez et gérez vos formations</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Filters and Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/50 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search and Filters */}
            <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
              {/* Search */}
              <div className="relative flex-1 min-w-[300px]">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                <Input
                  type="text"
                  placeholder="Rechercher un cours..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                  variant="bordered"
                  size="lg"
                  classNames={{
                    base: "w-full",
                    mainWrapper: "w-full",
                    input: "bg-white pl-12 w-full",
                    inputWrapper: "bg-white border-gray-300 shadow-sm hover:border-green-400 data-[hover=true]:border-green-400 group-data-[focus=true]:border-green-500 w-full"
                  }}
                />
              </div>

              {/* Category Filter */}
              <Select
                placeholder="Catégorie"
                selectedKeys={[selectedCategory]}
                onSelectionChange={(keys) => setSelectedCategory(Array.from(keys)[0] as string)}
                className="min-w-[180px]"
                variant="bordered"
              >
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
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
              >
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </Select>
            </div>

            {/* View Mode and Actions */}
            <div className="flex items-center space-x-3">
              <ButtonGroup variant="bordered">
                <Button
                  isIconOnly
                  onPress={() => setViewMode('grid')}
                  color={viewMode === 'grid' ? 'success' : 'default'}
                  variant={viewMode === 'grid' ? 'solid' : 'bordered'}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  isIconOnly
                  onPress={() => setViewMode('list')}
                  color={viewMode === 'list' ? 'success' : 'default'}
                  variant={viewMode === 'list' ? 'solid' : 'bordered'}
                >
                  <List className="w-4 h-4" />
                </Button>
              </ButtonGroup>

              <Button
                color="success"
                onPress={() => openModal('create')}
                startContent={<Plus className="w-4 h-4" />}
              >
                Nouveau cours
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          <p className="text-gray-600">
            <span className="font-semibold">{filteredCourses.length}</span> cours trouvé{filteredCourses.length > 1 ? 's' : ''}
            {searchTerm && <span> pour "{searchTerm}"</span>}
          </p>
        </motion.div>

        {/* Courses Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Course Image */}
                <div className="relative h-48 bg-gradient-to-br from-green-100 to-gray-100">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    width={300}
                    height={200}
                    className="w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {course.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button 
                      onClick={() => openModal('edit', course)}
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all duration-300"
                    >
                      <Edit className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="text-sm font-medium">{course.level}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span className="text-sm">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Instructor */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {course.instructor.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{course.instructor}</span>
                  </div>

                  {/* Course Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.modules} modules</span>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Progression</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 bg-green-600 rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2">
                    <Link
                      href={`/courses/${course.id}`}
                      className="flex-1 flex items-center justify-center space-x-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl transition-all duration-300 font-semibold"
                    >
                      <Play className="w-4 h-4" />
                      <span>Continuer</span>
                    </Link>
                    <button 
                      onClick={() => openModal('view', course)}
                      className="p-3 border border-gray-300 hover:bg-gray-50 rounded-2xl transition-all duration-300"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center space-x-6">
                  {/* Course Image */}
                  <div className="relative w-24 h-24 bg-gradient-to-br from-green-100 to-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={course.thumbnail}
                      alt={course.title}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>

                  {/* Course Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                            {course.category}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 mb-3 line-clamp-1">{course.description}</p>
                        
                        <div className="flex items-center space-x-6 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center">
                              <span className="text-white text-xs font-bold">
                                {course.instructor.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <span>{course.instructor}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{course.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{course.students} étudiants</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 fill-current text-yellow-400" />
                            <span>{course.rating}</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-2 ml-4">
                        <Link
                          href={`/courses/${course.id}`}
                          className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl transition-all duration-300 font-semibold"
                        >
                          <Play className="w-4 h-4" />
                          <span>Continuer</span>
                        </Link>
                        <button 
                          onClick={() => openModal('view', course)}
                          className="p-3 border border-gray-300 hover:bg-gray-50 rounded-2xl transition-all duration-300"
                        >
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button 
                          onClick={() => openModal('edit', course)}
                          className="p-3 border border-gray-300 hover:bg-gray-50 rounded-2xl transition-all duration-300"
                        >
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-4">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progression du cours</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 bg-green-600 rounded-full transition-all duration-500"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun cours trouvé</h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou explorez nos catégories.
            </p>
            <Button
              color="success"
              onPress={() => openModal('create')}
              startContent={<Plus className="w-4 h-4" />}
            >
              Créer un nouveau cours
            </Button>
          </motion.div>
        )}
      </div>

      {/* Course Modal */}
      <CourseModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        mode={modalState.mode}
        course={modalState.course}
      />
    </div>
  )
}