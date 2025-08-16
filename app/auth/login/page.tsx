'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, EyeOff, LogIn, ArrowLeft, User, UserCheck, Shield, Sparkles, Lock, Mail, GraduationCap, BookOpen, Users } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate login
    setTimeout(() => {
      setIsLoading(false)
      // Mock redirect based on role
      if (role === 'student') {
        window.location.href = '/dashboard/student'
      } else if (role === 'teacher') {
        window.location.href = '/dashboard/teacher'
      } else {
        window.location.href = '/dashboard/admin'
      }
    }, 1500)
  }

  const roleOptions = [
    { value: 'student', label: 'Étudiant', icon: User, color: 'from-emerald-500 to-teal-500' },
    { value: 'teacher', label: 'Enseignant', icon: UserCheck, color: 'from-emerald-600 to-teal-600' },
    { value: 'admin', label: 'Administrateur', icon: Shield, color: 'from-emerald-500 to-teal-600' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-teal-900 relative overflow-hidden">
      {/* Advanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-600/20 via-teal-600/20 to-emerald-600/20"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-emerald-400/30 to-teal-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-teal-400/30 to-emerald-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-2xl animate-float"></div>
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Side - Welcome Section */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-emerald-500/10"></div>
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-teal-400/20 to-emerald-400/20 rounded-full blur-xl"></div>
          
          <div className="relative z-10 flex flex-col justify-center items-center p-16 text-white w-full">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-lg text-center"
            >
              {/* Logo with enhanced styling */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-12"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-full blur-xl scale-150"></div>
                  <Image
                    src="/logo.png"
                    alt="ES BTP Logo"
                    width={140}
                    height={140}
                    className="relative mx-auto drop-shadow-2xl filter brightness-110"
                  />
                </div>
              </motion.div>
              
              {/* Enhanced Typography */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-emerald-200 via-teal-100 to-emerald-200 bg-clip-text text-transparent leading-tight">
                  ES BTP
                </h1>
                <h2 className="text-2xl font-bold mb-6 text-emerald-100 tracking-wide">
                  École Spéciale du Bâtiment
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto mb-8 rounded-full"></div>
              </motion.div>
              
              {/* Enhanced Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl text-emerald-100 leading-relaxed mb-12 font-light"
              >
                Transformez votre avenir professionnel avec la plateforme d'apprentissage 
                la plus avancée dédiée aux métiers du BTP
              </motion.p>
              
              {/* Enhanced Features with 2x2 grid design */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { text: "Formations certifiantes", icon: GraduationCap, gradient: "from-emerald-500 to-teal-500" },
                  { text: "Cours interactifs", icon: BookOpen, gradient: "from-teal-500 to-cyan-500" },
                  { text: "Experts actifs", icon: Users, gradient: "from-emerald-600 to-green-500" },
                  { text: "Plateforme moderne", icon: Sparkles, gradient: "from-teal-600 to-emerald-600" }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    className="group relative"
                  >
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
                    
                    {/* Main card */}
                    <div className="relative bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25 hover:border-white/40 transition-all duration-300 shadow-lg hover:shadow-xl">
                      <div className="text-center space-y-3">
                        {/* Icon with enhanced styling */}
                        <div className="flex justify-center">
                          <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative`}>
                            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <feature.icon className="w-6 h-6 text-white relative z-10" />
                          </div>
                        </div>
                        
                        {/* Text content */}
                        <div>
                          <h3 className="text-white font-semibold text-sm leading-tight group-hover:text-emerald-100 transition-colors duration-300">
                            {feature.text}
                          </h3>
                          
                          {/* Decorative line */}
                          <div className="mt-2 mx-auto h-0.5 w-8 bg-gradient-to-r from-emerald-400/50 to-teal-400/50 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                        </div>
                      </div>
                      
                      {/* Subtle background pattern */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Stats or additional info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="mt-12 grid grid-cols-2 gap-6"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300 mb-1">500+</div>
                  <div className="text-sm text-teal-200">Étudiants</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-300 mb-1">50+</div>
                  <div className="text-sm text-emerald-200">Cours</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            {/* Back button */}
            <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors lg:hidden">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Link>

            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <Image
                src="/logo.png"
                alt="ES BTP Logo"
                width={80}
                height={80}
                className="mx-auto mb-4"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl"
            >
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-300/30 px-4 py-2 rounded-full mb-6"
                >
                  <Lock className="w-4 h-4 text-emerald-300" />
                  <span className="text-emerald-100 font-medium text-sm">Connexion sécurisée</span>
                </motion.div>
                
                <h1 className="text-3xl font-bold text-white mb-2">Bon retour !</h1>
                <p className="text-emerald-200">Connectez-vous pour accéder à vos cours</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                {/* Role Selection */}
                <div>
                  <label className="block text-sm font-semibold text-white/90 mb-4">Choisissez votre profil</label>
                  <div className="grid grid-cols-1 gap-3">
                    {roleOptions.map((option) => (
                      <motion.div
                        key={option.value}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="transform transition-all duration-300"
                      >
                        <input
                          type="radio"
                          id={option.value}
                          name="role"
                          value={option.value}
                          checked={role === option.value}
                          onChange={(e) => setRole(e.target.value)}
                          className="hidden"
                        />
                        <label
                          htmlFor={option.value}
                          className={`flex items-center p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 backdrop-blur-sm ${
                            role === option.value
                              ? 'border-emerald-400/50 bg-emerald-500/20 shadow-lg shadow-emerald-500/25'
                              : 'border-white/20 bg-white/5 hover:border-white/30 hover:bg-white/10'
                          }`}
                        >
                          <div className={`w-12 h-12 bg-gradient-to-r ${option.color} rounded-xl flex items-center justify-center mr-4 shadow-lg`}>
                            <option.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="font-semibold text-white">{option.label}</span>
                        </label>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-white/90 mb-3">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Adresse email
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-6 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                      placeholder="votre.email@esbtp.fr"
                      required
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 pointer-events-none"></div>
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-white/90 mb-3">
                    <Lock className="w-4 h-4 inline mr-2" />
                    Mot de passe
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-6 py-4 pr-14 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 pointer-events-none"></div>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <Link href="/auth/reset-password" className="text-emerald-300 hover:text-teal-200 text-sm font-medium transition-colors">
                    Mot de passe oublié ?
                  </Link>
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 flex items-center justify-center disabled:opacity-50 border border-emerald-400/30"
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Connexion en cours...
                    </div>
                  ) : (
                    <>
                      <LogIn className="w-5 h-5 mr-2" />
                      Se connecter
                    </>
                  )}
                </motion.button>
              </form>

              {/* Register Link */}
              <div className="text-center mt-8 pt-6 border-t border-white/20">
                <p className="text-white/80">
                  Pas encore de compte ?{' '}
                  <Link href="/auth/register" className="text-emerald-300 hover:text-teal-200 font-semibold transition-colors">
                    S'inscrire gratuitement
                  </Link>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}