'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  User,
  Mail,
  Phone,
  Shield,
  Eye,
  EyeOff,
  Save,
  UserPlus,
  AlertCircle,
  CheckCircle,
  Lock,
  GraduationCap,
  Users,
  BookOpen
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CreateUserPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'student',
    password: '',
    confirmPassword: '',
    department: '',
    sendWelcomeEmail: true
  })
  
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const roles = [
    { 
      value: 'student', 
      label: 'Étudiant', 
      icon: GraduationCap, 
      color: 'bg-green-600',
      bgColor: 'bg-green-50',
      description: 'Accès aux cours et formations'
    },
    { 
      value: 'teacher', 
      label: 'Enseignant', 
      icon: BookOpen, 
      color: 'bg-orange-600',
      bgColor: 'bg-orange-50',
      description: 'Création et gestion des cours'
    },
    { 
      value: 'admin', 
      label: 'Administrateur', 
      icon: Shield, 
      color: 'bg-green-600',
      bgColor: 'bg-green-50',
      description: 'Administration complète'
    }
  ]

  const departments = [
    'Gros Œuvre',
    'Second Œuvre',
    'Génie Civil',
    'Architecture',
    'Géotechnique',
    'Management de Projet',
    'Sécurité et Environnement'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      alert('Utilisateur créé avec succès !')
      // Reset form or redirect
    }, 2000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/admin" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-orange-400/20 rounded-2xl blur-lg scale-110"></div>
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={50}
                  height={50}
                  className="relative rounded-2xl shadow-lg"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-700">Nouvel Utilisateur</h1>
                <p className="text-sm font-semibold text-gray-600">Créer un compte utilisateur</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-r from-green-400/5 to-orange-400/5 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              {/* Header Section */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <UserPlus className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-gray-900">Créer un utilisateur</h2>
                  <p className="text-gray-600">Ajoutez un nouvel utilisateur à la plateforme ES BTP</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <User className="w-5 h-5 mr-2 text-green-600" />
                    Informations personnelles
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom *</label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                        placeholder="Entrez le prénom"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nom *</label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                        placeholder="Entrez le nom"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                          placeholder="utilisateur@esbtp.fr"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                          placeholder="+33 6 12 34 56 78"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role Selection */}
                <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-orange-600" />
                    Rôle et permissions
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {roles.map((role) => (
                      <motion.div
                        key={role.value}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="transform transition-all duration-300"
                      >
                        <input
                          type="radio"
                          id={role.value}
                          name="role"
                          value={role.value}
                          checked={formData.role === role.value}
                          onChange={(e) => handleInputChange('role', e.target.value)}
                          className="hidden"
                        />
                        <label
                          htmlFor={role.value}
                          className={`flex flex-col items-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 backdrop-blur-sm ${
                            formData.role === role.value
                              ? `${role.bgColor} border-green-400/50 shadow-lg shadow-green-500/25`
                              : 'bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white/90'
                          }`}
                        >
                          <div className={`w-16 h-16 ${role.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                            <role.icon className="w-8 h-8 text-white" />
                          </div>
                          <span className="font-bold text-gray-900 text-lg mb-2">{role.label}</span>
                          <span className="text-sm text-gray-600 text-center">{role.description}</span>
                        </label>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Département</label>
                    <select
                      value={formData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                    >
                      <option value="">Sélectionnez un département</option>
                      {departments.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Security */}
                <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                    <Lock className="w-5 h-5 mr-2 text-green-600" />
                    Sécurité
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe *</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={formData.password}
                          onChange={(e) => handleInputChange('password', e.target.value)}
                          className="w-full px-4 py-3 pr-12 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer le mot de passe *</label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          required
                          value={formData.confirmPassword}
                          onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                          className="w-full px-4 py-3 pr-12 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300 bg-white/80"
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Password validation */}
                  <div className="mt-4 p-4 bg-orange-50 rounded-2xl border border-orange-200/50">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-orange-800 mb-2">Exigences du mot de passe :</p>
                        <ul className="text-sm text-orange-700 space-y-1">
                          <li>• Au moins 8 caractères</li>
                          <li>• Une lettre majuscule et minuscule</li>
                          <li>• Un chiffre et un caractère spécial</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Options */}
                <div className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Options</h3>
                  
                  <div className="flex items-center justify-between p-4 bg-white/80 rounded-2xl border border-gray-200">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-semibold text-gray-900">Email de bienvenue</p>
                        <p className="text-sm text-gray-600">Envoyer un email avec les informations de connexion</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.sendWelcomeEmail}
                        onChange={(e) => handleInputChange('sendWelcomeEmail', e.target.checked.toString())}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                    </label>
                  </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                  <Link
                    href="/dashboard/admin"
                    className="px-8 py-3 border border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all duration-300 font-semibold"
                  >
                    Annuler
                  </Link>
                  
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center font-bold disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Création en cours...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        Créer l'utilisateur
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}