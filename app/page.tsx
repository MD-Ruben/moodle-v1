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
  Lightbulb,
  Menu,
  X,
  Phone,
  Mail
} from 'lucide-react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const stats = [
    { 
      icon: Users, 
      value: '50+', 
      label: 'Établissements clients',
      gradient: 'from-[#0453cb] to-[#1b64d4]'
    },
    { 
      icon: BookOpen, 
      value: '10K+', 
      label: 'Étudiants formés',
      gradient: 'from-[#06b6d4] to-[#0891b2]'
    },
    { 
      icon: GraduationCap, 
      value: '95%', 
      label: 'Satisfaction clients',
      gradient: 'from-[#10b981] to-[#059669]'
    },
    { 
      icon: TrendingUp, 
      value: '+35%', 
      label: 'Croissance annuelle',
      gradient: 'from-[#8b5cf6] to-[#7c3aed]'
    }
  ]

  const features = [
    {
      icon: BookOpen,
      title: 'Plateforme Personnalisable',
      description: 'Interface moderne entièrement adaptable aux besoins spécifiques de votre établissement',
      color: 'from-[#0453cb] to-[#1b64d4]',
      delay: 0.1
    },
    {
      icon: Users,
      title: 'Support 24/7',
      description: 'Assistance technique dédiée et support pédagogique pour accompagner votre succès',
      color: 'from-[#06b6d4] to-[#0891b2]',
      delay: 0.2
    },
    {
      icon: Building2,
      title: 'Intégration Facile',
      description: 'Déploiement rapide et migration sécurisée de vos contenus existants',
      color: 'from-[#10b981] to-[#059669]',
      delay: 0.3
    },
    {
      icon: Award,
      title: 'Analytics Avancés',
      description: 'Tableaux de bord détaillés pour suivre les performances et l\'engagement',
      color: 'from-[#8b5cf6] to-[#7c3aed]',
      delay: 0.4
    }
  ]

  const courses = [
    {
      title: 'Université Technique',
      description: 'Solution complète pour l\'enseignement supérieur technique et scientifique',
      progress: 92,
      color: 'from-[#0453cb] to-[#1b64d4]',
      icon: Building2,
      category: 'Établissement',
      duration: 'SaaS',
      students: '5.2K'
    },
    {
      title: 'École de Commerce',
      description: 'Plateforme adaptée aux formations commerciales et management',
      progress: 88,
      color: 'from-[#06b6d4] to-[#0891b2]',
      icon: Target,
      category: 'Établissement',
      duration: 'SaaS',
      students: '3.7K'
    },
    {
      title: 'Centre de Formation',
      description: 'Solution flexible pour la formation continue et professionnelle',
      progress: 95,
      color: 'from-[#10b981] to-[#059669]',
      icon: Shield,
      category: 'Établissement',
      duration: 'SaaS',
      students: '2.1K'
    }
  ]

  return (
    <div className="min-h-screen bg-[#f1f5f9]">
      {/* Navigation */}
      <nav className="bg-[#ffffff]/95 backdrop-blur-xl border-b border-[#0453cb]/10 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo KLASSCI */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-[#111827]">KLASSCI</h1>
                <p className="text-xs text-[#6b7280] font-medium">Solution SaaS Moodle</p>
              </div>
            </motion.div>

            {/* Navigation Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-[#6b7280] hover:text-[#0453cb] transition-colors duration-300 font-medium">
                Fonctionnalités
              </a>
              <a href="#courses" className="text-[#6b7280] hover:text-[#0453cb] transition-colors duration-300 font-medium">
                Cours
              </a>
              <a href="#about" className="text-[#6b7280] hover:text-[#0453cb] transition-colors duration-300 font-medium">
                À propos
              </a>
              <Link href="/auth/login">
                <button className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg hover:shadow-[#0453cb]/25 transition-all duration-300 hover:scale-105">
                  Se connecter
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 py-4 border-t border-[#0453cb]/10"
            >
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-[#6b7280] hover:text-[#0453cb] transition-colors font-medium">
                  Fonctionnalités
                </a>
                <a href="#courses" className="text-[#6b7280] hover:text-[#0453cb] transition-colors font-medium">
                  Cours
                </a>
                <Link href="/auth/login">
                  <button className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] text-white font-semibold px-6 py-3 rounded-xl w-full">
                    Se connecter
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-72 h-72 bg-gradient-to-r from-[#0453cb]/10 to-[#1b64d4]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-r from-[#06b6d4]/10 to-[#0891b2]/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#0453cb]/10 to-[#1b64d4]/10 border border-[#0453cb]/20 px-6 py-3 rounded-full mb-8"
            >
              <Sparkles className="w-5 h-5 text-[#0453cb]" />
              <span className="text-[#0453cb] font-semibold">Solution SaaS de Formation en Ligne</span>
            </motion.div>

            {/* Titre Principal */}
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight text-[#111827]">
              <span className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] bg-clip-text text-transparent">
                KLASSCI Moodle
              </span>
              <br />
              <span className="text-[#111827]">Solution SaaS</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#6b7280] mb-12 leading-relaxed max-w-4xl mx-auto font-medium">
              La solution SaaS Moodle complète pour les établissements d'enseignement. 
              Transformez votre pédagogie avec une plateforme moderne et personnalisable.
            </p>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link href="/auth/login">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl hover:shadow-[#0453cb]/25 transition-all duration-300"
                >
                  <span className="flex items-center space-x-2">
                    <span>Commencer maintenant</span>
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </motion.button>
              </Link>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#ffffff] text-[#0453cb] font-semibold px-8 py-4 rounded-xl text-lg border border-[#0453cb]/20 hover:bg-[#0453cb]/5 transition-all duration-300"
              >
                <div className="flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Voir la démo</span>
                </div>
              </motion.button>
            </div>

            {/* Statistiques */}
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
                  <div className={`bg-gradient-to-br ${stat.gradient} rounded-2xl p-6 text-white text-center shadow-xl hover:shadow-2xl hover:shadow-[#0453cb]/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2`}>
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-all duration-300">
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-2xl font-black mb-2">{stat.value}</div>
                    <div className="text-sm opacity-90 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-[#ffffff]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#0453cb]/10 to-[#1b64d4]/10 border border-[#0453cb]/20 px-6 py-3 rounded-full mb-8">
              <Zap className="w-5 h-5 text-[#0453cb]" />
              <span className="text-[#0453cb] font-semibold">Fonctionnalités Avancées</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#111827]">
              Fonctionnalités <span className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] bg-clip-text text-transparent">Révolutionnaires</span>
            </h2>
            <p className="text-xl text-[#6b7280] max-w-3xl mx-auto font-medium">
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
                <div className="bg-[#ffffff] border border-[#0453cb]/10 rounded-2xl p-8 text-center h-full hover:shadow-xl hover:shadow-[#0453cb]/10 transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:scale-110`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-[#111827]">{feature.title}</h3>
                  <p className="text-[#6b7280] leading-relaxed font-medium">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-[#f1f5f9]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#06b6d4]/10 to-[#0891b2]/10 border border-[#06b6d4]/20 px-6 py-3 rounded-full mb-8">
              <Rocket className="w-5 h-5 text-[#06b6d4]" />
              <span className="text-[#06b6d4] font-semibold">Clients Satisfaits</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#111827]">
              <span className="bg-gradient-to-r from-[#06b6d4] to-[#0891b2] bg-clip-text text-transparent">Nos Clients</span> Satisfaits
            </h2>
            <p className="text-xl text-[#6b7280] max-w-3xl mx-auto font-medium">
              Découvrez comment nos établissements partenaires transforment leur pédagogie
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
                <div className="bg-[#ffffff] border border-[#0453cb]/10 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-[#0453cb]/10 transition-all duration-500 hover:-translate-y-2">
                  <div className={`h-48 bg-gradient-to-r ${course.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
                    <course.icon className="w-20 h-20 text-white opacity-90 relative z-10" />
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-white text-sm font-medium">{course.category}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 flex items-center space-x-4 text-white text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-[#111827]">{course.title}</h3>
                    <p className="text-[#6b7280] mb-6 font-medium">{course.description}</p>
                    
                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-[#6b7280] mb-2 font-medium">
                        <span>Progression moyenne</span>
                        <span className="font-bold">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-[#f1f5f9] rounded-full h-3 overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${course.progress}%` }}
                          transition={{ duration: 1.5, delay: 0.5 }}
                          className={`h-3 bg-gradient-to-r ${course.color} rounded-full transition-all duration-1000`}
                        ></motion.div>
                      </div>
                    </div>

                    <Link href="#contact">
                      <button className="w-full bg-gradient-to-r from-[#0453cb] to-[#1b64d4] text-white font-semibold py-4 rounded-xl hover:shadow-lg hover:shadow-[#0453cb]/25 transition-all duration-300 hover:scale-105">
                        Découvrir l'offre
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#ffffff]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] relative">
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/10"></div>
              <div className="relative z-10 text-center py-24 px-6">
                <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-3 rounded-full mb-8">
                  <Lightbulb className="w-5 h-5 text-white" />
                  <span className="text-white font-semibold">Demandez une Démonstration</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                  Prêt à Transformer Votre Établissement ?
                </h2>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto font-medium">
                  Rejoignez plus de 50 établissements qui ont déjà choisi 
                  l'excellence avec KLASSCI Moodle SaaS
                </p>
                <a href="#contact">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-white text-[#0453cb] font-bold px-10 py-5 rounded-xl text-xl hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-center space-x-2">
                      <span>Démarrer Maintenant</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </motion.button>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-r from-[#f8fafc] to-[#f1f5f9]">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#0453cb]/10 to-[#1b64d4]/10 border border-[#0453cb]/20 px-6 py-3 rounded-full mb-8">
              <Globe className="w-5 h-5 text-[#0453cb]" />
              <span className="text-[#0453cb] font-semibold">Contactez-nous</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6 text-[#111827]">
              Prêt à <span className="bg-gradient-to-r from-[#0453cb] to-[#1b64d4] bg-clip-text text-transparent">Démarrer</span> ?
            </h2>
            <p className="text-xl text-[#6b7280] max-w-3xl mx-auto font-medium mb-12">
              Découvrez comment KLASSCI Moodle peut transformer votre établissement. 
              Contactez notre équipe pour une démonstration personnalisée.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-[#0453cb]/10 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#111827]">Appelez-nous</h3>
                <p className="text-[#6b7280] font-medium mb-4">Discutons de vos besoins</p>
                <p className="text-[#0453cb] font-bold text-lg">+33 1 23 45 67 89</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-white border border-[#0453cb]/10 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#06b6d4] to-[#0891b2] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#111827]">Écrivez-nous</h3>
                <p className="text-[#6b7280] font-medium mb-4">Réponse sous 24h</p>
                <p className="text-[#06b6d4] font-bold text-lg">contact@klassci.com</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="bg-white border border-[#0453cb]/10 rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-[#111827]">Planifier une démo</h3>
                <p className="text-[#6b7280] font-medium mb-4">Découvrez en direct</p>
                <button className="text-[#10b981] font-bold text-lg hover:underline">
                  Réserver un créneau
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111827] text-white py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-black">KLASSCI</span>
              </div>
              <p className="text-[#9ca3af] leading-relaxed font-medium">
                La solution SaaS Moodle de référence pour les établissements d'enseignement. 
                Une plateforme moderne et évolutive pour réussir votre transformation digitale.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold mb-6 text-lg text-white">Solution</h3>
              <ul className="space-y-3 text-[#9ca3af]">
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Plateforme SaaS</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Personnalisation</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Intégrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Migrations</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-6 text-lg text-white">Support</h3>
              <ul className="space-y-3 text-[#9ca3af]">
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Centre d'aide</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300 font-medium">Communauté</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-6 text-lg text-white">Suivez-nous</h3>
              <div className="flex space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-[#0453cb] to-[#1b64d4] rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-[#0453cb]/25 transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">f</span>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-[#06b6d4] to-[#0891b2] rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-[#06b6d4]/25 transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">in</span>
                </div>
                <div className="w-12 h-12 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl flex items-center justify-center hover:shadow-lg hover:shadow-[#10b981]/25 transition-all duration-300 cursor-pointer hover:scale-110">
                  <span className="text-white font-bold">t</span>
                </div>
              </div>
              <p className="text-[#9ca3af] text-sm font-medium">
                Restez connecté pour les dernières actualités et innovations
              </p>
            </div>
          </div>
          
          <div className="border-t border-[#374151] mt-16 pt-8 text-center text-[#9ca3af]">
            <p className="font-medium">&copy; 2025 KLASSCI Moodle. Tous droits réservés. | Solution SaaS Moodle de référence</p>
          </div>
        </div>
      </footer>
    </div>
  )
}