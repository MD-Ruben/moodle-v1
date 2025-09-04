'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, ArrowLeft, Key, CheckCircle, AlertCircle, Shield, Clock, Lock } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simulate password reset request
    setTimeout(() => {
      setIsLoading(false)
      setIsSuccess(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-orange-900 relative overflow-hidden">
      {/* Advanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-yellow-400/30 to-orange-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-green-400/30 to-blue-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl animate-float"></div>
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* Left Side - Information Section */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          {/* Background decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-orange-500/5 to-green-500/10"></div>
          <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-green-400/20 to-orange-400/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-gradient-to-br from-orange-400/20 to-green-400/20 rounded-full blur-xl"></div>
          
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
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-orange-400/20 rounded-full blur-xl scale-150"></div>
                  <Image
                    src="/logo.png"
                    alt="ES BTP Logo"
                    width={140}
                    height={140}
                    className="relative mx-auto drop-shadow-2xl filter brightness-110"
                  />
                </div>
              </motion.div>
              
              {/* Key Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="w-24 h-24 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl"
              >
                <Key className="w-12 h-12 text-white" />
              </motion.div>
              
              {/* Enhanced Typography */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-green-200 via-orange-100 to-green-200 bg-clip-text text-transparent leading-tight">
                  Mot de passe oublié ?
                </h1>
                <h2 className="text-2xl font-bold mb-6 text-green-100 tracking-wide">
                  Pas de problème !
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-orange-400 mx-auto mb-8 rounded-full"></div>
              </motion.div>
              
              {/* Enhanced Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-xl text-green-100 leading-relaxed mb-12 font-light"
              >
                Entrez votre adresse email et nous vous enverrons un lien 
                pour réinitialiser votre mot de passe en toute sécurité.
              </motion.p>
              
              {/* Enhanced Security Features with 2x2 grid design */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { text: "Lien sécurisé", icon: Lock, gradient: "from-emerald-500 to-teal-500" },
                  { text: "Expiration auto", icon: Clock, gradient: "from-teal-500 to-cyan-500" },
                  { text: "Protection spam", icon: Shield, gradient: "from-emerald-600 to-green-500" },
                  { text: "Email vérifié", icon: CheckCircle, gradient: "from-teal-600 to-emerald-600" }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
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
              
              {/* Security assurance */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.6 }}
                className="mt-12 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-300 mb-2">Sécurité garantie</div>
                  <div className="text-sm text-orange-200">Vos données sont protégées selon les normes RGPD</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Right Side - Reset Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md">
            {/* Back button */}
            <Link href="/auth/login" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la connexion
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
              {!isSuccess ? (
                <>
                  {/* Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-300/30 px-4 py-2 rounded-full mb-6"
                    >
                      <Key className="w-4 h-4 text-orange-300" />
                      <span className="text-orange-100 font-medium text-sm">Réinitialisation</span>
                    </motion.div>
                    
                    <h1 className="text-3xl font-bold text-white mb-2">Réinitialiser</h1>
                    <p className="text-green-200">Entrez votre email pour recevoir le lien</p>
                  </div>

                  <form onSubmit={handleResetPassword} className="space-y-6">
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
                          className="w-full px-6 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                          placeholder="votre.email@esbtp.fr"
                          required
                        />
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-orange-500/10 to-red-500/10 pointer-events-none"></div>
                      </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-500/20 border border-blue-400/30 rounded-2xl p-4 flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-green-100">
                        <p className="font-semibold mb-1">Important</p>
                        <p>Si l'email existe dans notre système, vous recevrez un lien de réinitialisation dans les prochaines minutes.</p>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 flex items-center justify-center disabled:opacity-50 border border-orange-400/30"
                    >
                      {isLoading ? (
                        <div className="flex items-center">
                          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                          Envoi en cours...
                        </div>
                      ) : (
                        <>
                          <Mail className="w-5 h-5 mr-2" />
                          Envoyer le lien
                        </>
                      )}
                    </motion.button>
                  </form>
                </>
              ) : (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  
                  <h1 className="text-3xl font-bold text-white mb-4">Email envoyé !</h1>
                  <p className="text-green-200 mb-6 leading-relaxed">
                    Si l'adresse <strong>{email}</strong> est associée à un compte, 
                    vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.
                  </p>
                  
                  <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 mb-6">
                    <p className="text-green-100 text-sm">
                      <strong>Vérifiez vos spams</strong> si vous ne recevez pas l'email dans les 5 minutes.
                    </p>
                  </div>
                  
                  <Link
                    href="/auth/login"
                    className="inline-flex items-center text-green-300 hover:text-green-200 font-semibold transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Retour à la connexion
                  </Link>
                </motion.div>
              )}

              {/* Login Link */}
              {!isSuccess && (
                <div className="text-center mt-8 pt-6 border-t border-white/20">
                  <p className="text-white/80">
                    Vous vous souvenez de votre mot de passe ?{' '}
                    <Link href="/auth/login" className="text-green-300 hover:text-green-200 font-semibold transition-colors">
                      Se connecter
                    </Link>
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}