'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Clock,
  UserPlus,
  Database,
  Settings,
  ArrowUp,
  ArrowDown,
  User,
  MessageSquare,
  Shield
} from 'lucide-react'
import Link from 'next/link'
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter
} from '@nextui-org/react'

export default function AdminDashboard() {
  const [showUserModal, setShowUserModal] = useState(false)
  
  const [quickStats, setQuickStats] = useState({
    active_users: 0,
    completed_courses: 0,
    monthly_revenue: 0,
    satisfaction_rate: 0
  })

  const [systemMetrics, setSystemMetrics] = useState({
    cpu_usage: 0,
    ram_usage: 0,
    storage_usage: 0,
    network_usage: 0
  })

  // Récupération des données
  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => {
        if (data.quick_stats) {
          setQuickStats(data.quick_stats)
        }
        if (data.system_metrics) {
          setSystemMetrics(data.system_metrics)
        }
      })
      .catch(error => console.error('Erreur stats:', error))
  }, [])

  const statsData = [
    {
      title: "Utilisateurs Actifs",
      value: quickStats.active_users,
      trend: 'up',
      change: '+12%',
      color: 'blue',
      icon: Users
    },
    {
      title: "Cours Complétés",  
      value: quickStats.completed_courses,
      trend: 'up',
      change: '+8%',
      color: 'green',
      icon: BookOpen
    },
    {
      title: "Revenus Mensuels",
      value: `${quickStats.monthly_revenue}€`,
      trend: 'up', 
      change: '+15%',
      color: 'purple',
      icon: GraduationCap
    },
    {
      title: "Taux Satisfaction",
      value: `${quickStats.satisfaction_rate}%`,
      trend: 'up',
      change: '+3%',
      color: 'orange',
      icon: Clock
    }
  ]

  return (
    <div className="min-h-screen bg-background klassci-dashboard">
      <div className="container mx-auto px-6 py-8">
        {/* Header KLASSCI */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="klassci-header mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold mb-2">
              KLASSCI Moodle - Dashboard Admin 🎯
            </h1>
            <p className="header-subtitle">
              Plateforme d'apprentissage moderne - Tableau de bord administrateur
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowUserModal(true)}
              className="btn-klassci primary"
            >
              <UserPlus className="w-4 h-4" />
              Nouvel utilisateur
            </button>
            <button className="btn-klassci secondary">
              <Database className="w-4 h-4" />
              Sauvegarde
            </button>
            <Link href="/system/manage">
              <button className="btn-klassci secondary">
                <Settings className="w-4 h-4" />
                Système
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Statistiques */}
        <div className="klassci-stats-grid">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="klassci-stat-card"
            >
              <div className="klassci-stat-title">
                {stat.title}
              </div>
              <div className="klassci-stat-value">
                {stat.value}
              </div>
              <div className={`klassci-stat-trend ${stat.trend === 'up' ? 'positive' : 'negative'}`}>
                {stat.trend === 'up' ? (
                  <ArrowUp className="w-4 h-4" />
                ) : (
                  <ArrowDown className="w-4 h-4" />
                )}
                <span>{stat.change} vs mois dernier</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Métriques Système */}
        <div className="klassci-card mb-8">
          <div className="klassci-card-header">
            <h3 className="klassci-card-title">
              Performances Système
            </h3>
          </div>
          <div className="klassci-card-body">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {systemMetrics.cpu_usage}%
                </div>
                <div className="text-sm text-gray-600">CPU</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {systemMetrics.ram_usage}%
                </div>
                <div className="text-sm text-gray-600">RAM</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {systemMetrics.storage_usage}%
                </div>
                <div className="text-sm text-gray-600">Stockage</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {systemMetrics.network_usage}%
                </div>
                <div className="text-sm text-gray-600">Réseau</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Nouvel Utilisateur KLASSCI */}
      <Modal 
        isOpen={showUserModal} 
        onOpenChange={setShowUserModal}
        placement="center"
        backdrop="opaque"
        size="lg"
        className="klassci-modal"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="modal-header">
                <div className="klassci-modal-title">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <span>KLASSCI - Nouvel Utilisateur</span>
                </div>
              </ModalHeader>
              <ModalBody className="modal-body">
                <div className="klassci-grid-2">
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <User className="w-4 h-4 inline mr-2" />
                      Nom complet
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="Entrez le nom complet"
                      type="text"
                    />
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <MessageSquare className="w-4 h-4 inline mr-2" />
                      Email
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="email@klassci.com"
                      type="email"
                    />
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <Shield className="w-4 h-4 inline mr-2" />
                      Rôle utilisateur
                    </label>
                    <select className="klassci-form-select">
                      <option value="">Sélectionnez un rôle</option>
                      <option value="student">Étudiant</option>
                      <option value="teacher">Enseignant</option>
                      <option value="admin">Administrateur</option>
                    </select>
                  </div>
                  
                  <div className="klassci-form-group">
                    <label className="klassci-form-label">
                      <Settings className="w-4 h-4 inline mr-2" />
                      Mot de passe temporaire
                    </label>
                    <input
                      className="klassci-form-input"
                      placeholder="Mot de passe sécurisé"
                      type="password"
                    />
                  </div>
                </div>
              </ModalBody>
              <ModalFooter className="modal-footer">
                <button 
                  className="btn-klassci secondary"
                  onClick={onClose}
                >
                  Annuler
                </button>
                <button 
                  className="btn-klassci primary"
                  onClick={() => {
                    console.log('Création utilisateur KLASSCI')
                    onClose()
                  }}
                >
                  <UserPlus className="w-4 h-4" />
                  Créer l'utilisateur
                </button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}