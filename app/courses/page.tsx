'use client'

import { useState, useEffect } from 'react'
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
  TrendingUp,
  Bell,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import {
  LiquidGlassBackground,
  LiquidGlassCard,
  LiquidGlassButton,
  LiquidGlassInput,
  LiquidGlassSelect,
  FloatingOrbe,
  LiquidGlassStatCard,
  LiquidGlassStatsGrid
} from '@/components/ui/LiquidGlass'

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('recent')
  const [courses, setCourses] = useState([])
  const [stats, setStats] = useState({
    total_courses: 0,
    completed_courses: 0,
    in_progress_courses: 0,
    average_rating: 0
  })

  // Récupération des données
  useEffect(() => {
    // Stats des cours
    fetch('/api/courses/stats')
      .then(res => res.json())
      .then(data => {
        if (data.stats) {
          setStats(data.stats)
        }
      })
      .catch(error => console.error('Erreur stats cours:', error))

    // Liste des cours
    fetch('/api/courses')
      .then(res => res.json())
      .then(data => setCourses(data || []))
      .catch(error => console.error('Erreur cours:', error))
  }, [])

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
    const matchesSearch = course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const statsData = [
    {
      title: "Total Cours",
      value: stats.total_courses,
      trend: 'up',
      change: '+3 ce mois',
      color: 'blue',
      icon: BookOpen,
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      title: "Cours Terminés",  
      value: stats.completed_courses,
      trend: 'up',
      change: '+2 terminés',
      color: 'green',
      icon: Award,
      bgGradient: "from-green-50 to-green-100"
    },
    {
      title: "En Cours",
      value: stats.in_progress_courses,
      trend: 'up', 
      change: '1 nouveau',
      color: 'orange',
      icon: Clock,
      bgGradient: "from-orange-50 to-orange-100"
    },
    {
      title: "Note Moyenne",
      value: `${stats.average_rating}/5`,
      trend: 'up',
      change: '+0.2 points',
      color: 'purple',
      icon: Star,
      bgGradient: "from-purple-50 to-purple-100"
    }
  ]

  return (
    <LiquidGlassBackground variant="dark" className="klassci-dashboard">
      {/* Floating Orbes for ambient effect */}
      <FloatingOrbe size="lg" position="top-right" color="blue" delay={0} />
      <FloatingOrbe size="md" position="bottom-left" color="indigo" delay={1} />
      <FloatingOrbe size="sm" position="center" color="purple" delay={2} />
      
      {/* Liquid Glass Navbar */}
      <div className="relative z-20">
        <LiquidGlassCard variant="compact" opacity={5} blur="xl" className="m-6 mb-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/student" className="p-2 hover:bg-white/10 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-blue-300" />
              </Link>
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">
                  KLASSCI Cours
                </h1>
                <p className="text-blue-200 text-sm">Catalogue de Formation</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-blue-300" />
              </div>
              <div className="relative">
                <Bell className="w-5 h-5 text-blue-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">KC</span>
              </div>
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      <div className="container mx-auto px-6 py-4">
        {/* Header Liquid Glass */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <LiquidGlassCard variant="large" opacity={8} className="text-center">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex-1 text-left">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="flex items-center gap-4 mb-4"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-black text-white mb-2">
                      Catalogue de Cours KLASSCI
                    </h1>
                    <p className="text-blue-200 text-lg">
                      Explorez et gérez vos formations BTP
                    </p>
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-wrap gap-3 lg:flex-shrink-0"
              >
                <LiquidGlassButton
                  variant="primary"
                  size="lg"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Nouveau cours
                </LiquidGlassButton>
                <LiquidGlassButton variant="secondary">
                  <Filter className="w-5 h-5 mr-2" />
                  Filtres
                </LiquidGlassButton>
                <LiquidGlassButton variant="secondary">
                  <Grid className="w-5 h-5 mr-2" />
                  Vue grille
                </LiquidGlassButton>
              </motion.div>
            </div>
          </LiquidGlassCard>
        </motion.div>

        {/* Statistiques Liquid Glass */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <LiquidGlassStatsGrid columns={4}>
            {statsData.map((stat, index) => (
              <LiquidGlassStatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                trend={stat.trend}
                change={stat.change}
                icon={stat.icon}
                color={stat.color}
                delay={index * 0.1}
              />
            ))}
          </LiquidGlassStatsGrid>
        </motion.div>

        {/* Filtres Liquid Glass */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mb-8"
        >
          <LiquidGlassCard variant="default">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex flex-col md:flex-row gap-4 flex-1 w-full">
                {/* Search */}
                <div className="flex-1">
                  <LiquidGlassInput
                    placeholder="Rechercher un cours..."
                    icon={<Search className="w-5 h-5" />}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                {/* Category Filter */}
                <div className="min-w-[200px]">
                  <LiquidGlassSelect
                    placeholder="Sélectionnez une catégorie"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    options={categories}
                    icon={<Filter className="w-5 h-5" />}
                  />
                </div>

                {/* Sort */}
                <div className="min-w-[180px]">
                  <LiquidGlassSelect
                    placeholder="Trier par"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    options={sortOptions}
                    icon={<TrendingUp className="w-5 h-5" />}
                  />
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </motion.div>

        {/* Résultats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-6"
        >
          <p className="text-blue-200 font-medium">
            <span className="font-bold">{filteredCourses.length}</span> cours trouvé{filteredCourses.length > 1 ? 's' : ''}
            {searchTerm && <span> pour "{searchTerm}"</span>}
          </p>
        </motion.div>

        {/* Liste des cours */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cours */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-blue-400" />
                    Cours Disponibles
                  </h3>
                  <LiquidGlassButton variant="secondary" size="sm">
                    <span>Voir tous</span>
                    <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
                  </LiquidGlassButton>
                </div>
                <div className="space-y-4">
                  {filteredCourses.length === 0 ? (
                    <div className="text-center py-6">
                      <BookOpen className="w-12 h-12 text-blue-300 mx-auto mb-3" />
                      <p className="text-white font-medium">Aucun cours disponible</p>
                      <p className="text-sm text-blue-200">Les cours apparaîtront ici une fois ajoutés</p>
                    </div>
                  ) : (
                    filteredCourses.slice(0, 6).map((course, index) => (
                      <motion.div
                        key={course.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 + (index * 0.1) }}
                        className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                              <BookOpen className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{course.title}</h4>
                              <p className="text-sm text-blue-200">Par {course.instructor}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 fill-current text-yellow-400" />
                              <span className="text-blue-200 text-sm">{course.rating || '4.5'}</span>
                            </div>
                            <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs font-semibold">
                              {course.category}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm text-blue-200 mb-3">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Clock className="w-4 h-4" />
                              <span>{course.duration || '30h'}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>{course.students || 0} étudiants</span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Link href={`/courses/${course.id}`}>
                              <button className="p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors">
                                <Play className="w-4 h-4" />
                              </button>
                            </Link>
                            <button className="p-2 bg-gray-500/20 text-gray-300 rounded-lg hover:bg-gray-500/30 transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        {/* Barre de progression */}
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${course.progress || 0}%` }}
                          />
                        </div>
                        <div className="mt-2 text-sm text-blue-200">
                          Progression: {course.progress || 0}%
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>

          {/* Sidebar - Catégories et actions */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <LiquidGlassCard variant="default" className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-black text-white flex items-center gap-3">
                    <Filter className="w-6 h-6 text-blue-400" />
                    Actions Rapides
                  </h3>
                </div>
                <div className="space-y-4">
                  {/* Actions rapides */}
                  <div className="space-y-3">
                    <LiquidGlassButton variant="primary" className="w-full">
                      <Plus className="w-4 h-4 mr-2" />
                      Nouveau cours
                    </LiquidGlassButton>
                    <LiquidGlassButton variant="secondary" className="w-full">
                      <Calendar className="w-4 h-4 mr-2" />
                      Planning
                    </LiquidGlassButton>
                    <LiquidGlassButton variant="secondary" className="w-full">
                      <Award className="w-4 h-4 mr-2" />
                      Mes certificats
                    </LiquidGlassButton>
                  </div>
                  
                  {/* Catégories populaires */}
                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-lg font-bold text-white mb-4">Catégories Populaires</h4>
                    <div className="space-y-2">
                      {categories.slice(1).map((category, index) => (
                        <motion.button
                          key={category.value}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.9 + (index * 0.1) }}
                          onClick={() => setSelectedCategory(category.value)}
                          className={`w-full text-left p-3 rounded-xl transition-all duration-300 ${
                            selectedCategory === category.value 
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' 
                              : 'bg-white/5 text-blue-200 hover:bg-white/10 border border-white/10'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{category.label}</span>
                            <div className="w-6 h-6 bg-blue-500/20 rounded-lg flex items-center justify-center">
                              <BookOpen className="w-4 h-4 text-blue-400" />
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </LiquidGlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </LiquidGlassBackground>
  )
}