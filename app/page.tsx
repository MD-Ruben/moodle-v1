'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { 
  BookOpen, 
  Users, 
  GraduationCap, 
  Building2, 
  ArrowRight, 
  Play,
  Star,
  TrendingUp,
  Award,
  CheckCircle,
  ChevronRight,
  Calendar,
  Clock,
  Target,
  Sparkles,
  Zap,
  Rocket,
  Globe,
  Shield,
  Lightbulb
} from 'lucide-react'

export default function HomePage() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    { 
      icon: Users, 
      value: '250+', 
      label: 'Étudiants actifs',
      color: 'from-primary-500 to-primary-600',
      glow: 'shadow-glow'
    },
    { 
      icon: BookOpen, 
      value: '45', 
      label: 'Cours disponibles',
      color: 'from-secondary-500 to-secondary-600',
      glow: 'shadow-glow-orange'
    },
    { 
      icon: GraduationCap, 
      value: '87%', 
      label: 'Taux de réussite',
      color: 'from-accent-500 to-accent-600',
      glow: 'shadow-glow-yellow'
    },
    { 
      icon: TrendingUp, 
      value: '+12%', 
      label: 'Croissance mensuelle',
      color: 'from-primary-400 to-secondary-500',
      glow: 'shadow-glow'
    }
  ]

  const features = [
    {
      icon: BookOpen,
      title: 'Cours Interactifs',
      description: 'Apprentissage moderne avec vidéos, quiz et exercices pratiques',
      color: 'from-primary-500 to-primary-600',
      delay: 0.1
    },
    {
      icon: Users,
      title: 'Communauté Active',
      description: 'Échangez avec vos collègues et formateurs en temps réel',
      color: 'from-secondary-500 to-secondary-600',
      delay: 0.2
    },
    {
      icon: Building2,
      title: 'Projets Concrets',
      description: 'Mettez en pratique vos connaissances sur des chantiers réels',
      color: 'from-accent-500 to-accent-600',
      delay: 0.3
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'Obtenez des diplômes reconnus par l\'industrie du BTP',
      color: 'from-primary-400 to-secondary-500',
      delay: 0.4
    }
  ]

  const courses = [
    {
      title: 'Gros Œuvre',
      description: 'Fondations, structure et maçonnerie',
      progress: 85,
      color: 'from-primary-500 to-primary-600',
      icon: Building2,
      category: 'Construction'
    },
    {
      title: 'Second Œuvre',
      description: 'Installations électriques et plomberie',
      progress: 72,
      color: 'from-secondary-500 to-secondary-600',
      icon: Target,
      category: 'Installation'
    },
    {
      title: 'Sécurité Chantier',
      description: 'Normes et procédures de sécurité',
      progress: 95,
      color: 'from-accent-500 to-accent-600',
      icon: Shield,
      category: 'Sécurité'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50 overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-primary rounded-full opacity-10 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-secondary rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gradient-accent rounded-full opacity-10 animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-32 h-32 bg-gradient-brand rounded-full opacity-5 animate-float" style={{ animationDelay: '6s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 bg-white/80 backdrop-blur-xl border-b border-white/20 sticky top-0">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-4"
            >
              {/* Logo ES BTP révolutionnaire */}
              <div className="logo-es-btp">
                <div className="es">ES</div>
                <div className="btp">BTP</div>
                <div className="line"></div>
                <div className="line-2"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold gradient-text-primary">ES BTP</h1>
                <p className="text-sm text-gray-600">École Spéciale du Bâtiment</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:flex items-center space-x-8"
            >
              <a href="#courses" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">Cours</a>
              <a href="#features" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">Fonctionnalités</a>
              <a href="#about" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">À propos</a>
              <Link href="/auth/login">
                <button className="bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold px-6 py-3 rounded-2xl hover:shadow-glow transition-all duration-300 hover:scale-105">
                  Se connecter
                </button>
              </Link>
            </motion.div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            {/* Badge révolutionnaire */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200/50 px-6 py-3 rounded-full mb-8"
            >
              <Sparkles className="w-5 h-5 text-primary-600" />
              <span className="text-primary-700 font-semibold">Formation BTP de Nouvelle Génération</span>
            </motion.div>

            <h1 className="text-6xl md:text-7xl font-black mb-8 leading-tight">
              <span className="gradient-text">Formation BTP</span>
              <br />
              <span className="text-gray-900">de Nouvelle Génération</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed max-w-4xl mx-auto">
              Découvrez une plateforme d'apprentissage révolutionnaire qui transforme 
              la formation dans le bâtiment et les travaux publics avec des technologies de pointe
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link href="/auth/register">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-hero"
                >
                  <span>Commencer maintenant</span>
                </motion.button>
              </Link>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary-modern"
              >
                <Play className="w-5 h-5 mr-2" />
                Voir la démo
              </motion.button>
            </div>

            {/* Stats révolutionnaires */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  className="group"
                >
                  <div className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 text-white text-center shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2 ${stat.glow}`}>
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-sm opacity-90">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-50 to-secondary-50 border border-primary-200/50 px-6 py-3 rounded-full mb-8"
            >
              <Zap className="w-5 h-5 text-primary-600" />
              <span className="text-primary-700 font-semibold">Fonctionnalités Avancées</span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6 text-gray-900">
              <span className="gradient-text">Fonctionnalités</span> Révolutionnaires
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une plateforme conçue pour l'excellence, avec des outils modernes 
              qui transforment l'expérience d'apprentissage
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: feature.delay }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card-gradient p-8 text-center h-full">
                  <div className={`w-20 h-20 bg-gradient-to-r ${feature.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110`}>
                    <feature.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section id="courses" className="relative z-10 py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-secondary-50 to-accent-50 border border-secondary-200/50 px-6 py-3 rounded-full mb-8"
            >
              <Rocket className="w-5 h-5 text-secondary-600" />
              <span className="text-secondary-700 font-semibold">Cours Populaires</span>
            </motion.div>

            <h2 className="text-5xl font-bold mb-6 text-gray-900">
              <span className="gradient-text-secondary">Cours</span> Populaires
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos formations les plus demandées dans le secteur du BTP
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="card-3d overflow-hidden">
                  <div className={`h-40 bg-gradient-to-r ${course.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                    <course.icon className="w-20 h-20 text-white opacity-90 relative z-10" />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-white text-sm font-medium">{course.category}</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{course.title}</h3>
                    <p className="text-gray-600 mb-6">{course.description}</p>
                    
                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-gray-500 mb-2">
                        <span>Progression</span>
                        <span className="font-semibold">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${course.progress}%` }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className={`h-3 bg-gradient-to-r ${course.color} rounded-full transition-all duration-1000`}
                        ></motion.div>
                      </div>
                    </div>

                    <button className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold py-4 rounded-2xl hover:shadow-glow transition-all duration-300 hover:scale-105">
                      Continuer
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="bg-gradient-hero relative">
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/10"></div>
              <div className="relative z-10 text-center py-24 px-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-3 rounded-full mb-8"
                >
                  <Lightbulb className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Prêt à Transformer Votre Avenir ?</span>
                </motion.div>

                <h2 className="text-5xl font-bold text-white mb-6">
                  Prêt à Transformer Votre Avenir ?
                </h2>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Rejoignez des milliers de professionnels qui ont déjà choisi 
                  l'excellence avec ES BTP
                </p>
                <Link href="/auth/register">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-primary-600 font-bold px-10 py-5 rounded-2xl text-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                  >
                    Commencer Maintenant
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-900 text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-4 mb-6">
                {/* Logo ES BTP dans le footer */}
                <div className="logo-es-btp w-12 h-12">
                  <div className="es text-sm">ES</div>
                  <div className="btp text-sm">BTP</div>
                  <div className="line w-6 h-0.5"></div>
                  <div className="line-2 w-4 h-0.5"></div>
                </div>
                <span className="text-2xl font-bold">ES BTP</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                L'excellence dans la formation du bâtiment et des travaux publics. 
                Une approche moderne et innovante pour former les professionnels de demain.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6 text-lg">Formation</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Cours en ligne</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Certifications</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Projets pratiques</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Formation continue</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6 text-lg">Support</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Communauté</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-6 text-lg">Suivez-nous</h3>
              <div className="flex space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl flex items-center justify-center hover:shadow-glow transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">f</span>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center hover:shadow-glow-orange transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">in</span>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center hover:shadow-glow-yellow transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">t</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Restez connecté pour les dernières actualités et innovations
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ES BTP. Tous droits réservés. | Formation d'excellence en BTP</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
