'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Lock,
  Mail,
  Smartphone,
  Eye,
  EyeOff,
  Save,
  RefreshCw
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [showPassword, setShowPassword] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: true
  })
  
  const [profileData, setProfileData] = useState({
    firstName: 'Pierre',
    lastName: 'Martin',
    email: 'pierre.martin@esbtp.fr',
    phone: '+33 6 12 34 56 78',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const tabs = [
    { id: 'profile', label: 'Profil', icon: User, color: 'bg-green-600' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'bg-orange-600' },
    { id: 'security', label: 'Sécurité', icon: Shield, color: 'bg-green-600' },
    { id: 'appearance', label: 'Apparence', icon: Palette, color: 'bg-orange-600' }
  ]

  const handleSave = () => {
    // Mock save functionality
    alert('Paramètres sauvegardés avec succès !')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/student" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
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
                <h1 className="text-2xl font-black text-green-700">Paramètres</h1>
                <p className="text-sm font-semibold text-gray-600">Gérez vos préférences</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/50 sticky top-32"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-6">Navigation</h3>
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 p-4 rounded-2xl transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-green-50 border border-green-200/50 shadow-lg'
                        : 'hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <div className={`w-8 h-8 ${tab.color} rounded-lg flex items-center justify-center shadow-lg`}>
                      <tab.icon className="w-4 h-4 text-white" />
                    </div>
                    <span className={`font-semibold ${
                      activeTab === tab.id ? 'text-green-700' : 'text-gray-700'
                    }`}>
                      {tab.label}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
            >
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-6">Informations du profil</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
                      <input
                        type="text"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
                      <input
                        type="text"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-6">Préférences de notification</h2>
                  <div className="space-y-6">
                    {[
                      { key: 'email', label: 'Notifications par email', icon: Mail, description: 'Recevez des notifications importantes par email' },
                      { key: 'push', label: 'Notifications push', icon: Bell, description: 'Notifications en temps réel sur votre navigateur' },
                      { key: 'sms', label: 'Notifications SMS', icon: Smartphone, description: 'Notifications urgentes par SMS' }
                    ].map((notif) => (
                      <div key={notif.key} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <notif.icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{notif.label}</h3>
                            <p className="text-sm text-gray-600">{notif.description}</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications[notif.key as keyof typeof notifications]}
                            onChange={(e) => setNotifications({...notifications, [notif.key]: e.target.checked})}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-6">Sécurité et mot de passe</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe actuel</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={profileData.currentPassword}
                          onChange={(e) => setProfileData({...profileData, currentPassword: e.target.value})}
                          className="w-full px-4 py-3 pr-12 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                          placeholder="Entrez votre mot de passe actuel"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nouveau mot de passe</label>
                      <input
                        type="password"
                        value={profileData.newPassword}
                        onChange={(e) => setProfileData({...profileData, newPassword: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                        placeholder="Entrez votre nouveau mot de passe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Confirmer le mot de passe</label>
                      <input
                        type="password"
                        value={profileData.confirmPassword}
                        onChange={(e) => setProfileData({...profileData, confirmPassword: e.target.value})}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300"
                        placeholder="Confirmez votre nouveau mot de passe"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Appearance Tab */}
              {activeTab === 'appearance' && (
                <div>
                  <h2 className="text-2xl font-black text-gray-900 mb-6">Apparence et préférences</h2>
                  <div className="space-y-6">
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-4">Thème de couleur</h3>
                      <div className="grid grid-cols-3 gap-4">
                        {[
                          { name: 'Clair', colors: ['bg-white', 'bg-gray-100', 'bg-gray-200'] },
                          { name: 'Sombre', colors: ['bg-gray-800', 'bg-gray-700', 'bg-gray-600'] },
                          { name: 'Auto', colors: ['bg-green-500', 'bg-orange-500', 'bg-gray-500'] }
                        ].map((theme) => (
                          <div key={theme.name} className="p-4 border-2 border-green-500 rounded-2xl cursor-pointer hover:shadow-lg transition-all duration-300">
                            <div className="flex space-x-2 mb-3">
                              {theme.colors.map((color, index) => (
                                <div key={index} className={`w-6 h-6 ${color} rounded-full shadow-lg`}></div>
                              ))}
                            </div>
                            <p className="font-semibold text-gray-900">{theme.name}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-4">Langue</h3>
                      <select className="w-full px-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent transition-all duration-300">
                        <option value="fr">Français</option>
                        <option value="en">English</option>
                        <option value="es">Español</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-gray-200">
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all duration-300 flex items-center">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Réinitialiser
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSave}
                  className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center font-bold"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Sauvegarder
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}