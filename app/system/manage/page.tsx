'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Shield, 
  Users, 
  Database, 
  Server, 
  Activity, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  RefreshCw,
  HardDrive,
  Cpu,
  Wifi,
  Battery,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function SystemManage() {
  const [selectedTab, setSelectedTab] = useState('overview')

  const systemMetrics = {
    uptime: '15 jours 3h 42m',
    cpu: 23,
    memory: 67,
    disk: 45,
    network: 12.5,
    activeUsers: 234,
    activeSessions: 156,
    databaseSize: '2.3 GB',
    lastBackup: '2024-01-15 03:00:00'
  }

  const systemServices = [
    { name: 'Web Server', status: 'running', uptime: '15d 3h' },
    { name: 'Database', status: 'running', uptime: '15d 3h' },
    { name: 'Email Service', status: 'running', uptime: '2d 5h' },
    { name: 'File Storage', status: 'running', uptime: '15d 3h' },
    { name: 'Backup Service', status: 'warning', uptime: '12h 30m' },
    { name: 'Analytics', status: 'running', uptime: '7d 2h' }
  ]

  const recentLogs = [
    { time: '2024-01-15 14:32:15', level: 'INFO', message: 'Sauvegarde automatique complétée' },
    { time: '2024-01-15 14:15:03', level: 'WARN', message: 'Utilisation mémoire élevée (75%)' },
    { time: '2024-01-15 13:45:22', level: 'INFO', message: '15 nouveaux utilisateurs enregistrés' },
    { time: '2024-01-15 13:30:11', level: 'ERROR', message: 'Échec de connexion à l\'API externe' },
    { time: '2024-01-15 12:55:44', level: 'INFO', message: 'Redémarrage du service email' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                href="/dashboard/admin"
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={40}
                  height={40}
                  className="rounded-lg shadow-sm"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-green-700">Gestion Système</h1>
                <p className="text-sm font-semibold text-gray-600">Monitoring et administration</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8">
          {[
            { id: 'overview', label: 'Vue d\'ensemble', icon: Activity },
            { id: 'services', label: 'Services', icon: Server },
            { id: 'database', label: 'Base de données', icon: Database },
            { id: 'logs', label: 'Logs système', icon: Settings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTab === tab.id
                  ? 'bg-white text-green-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {selectedTab === 'overview' && (
          <div className="space-y-8">
            {/* System Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: Cpu, 
                  label: "CPU", 
                  value: `${systemMetrics.cpu}%`,
                  color: "bg-green-600"
                },
                { 
                  icon: HardDrive, 
                  label: "Mémoire", 
                  value: `${systemMetrics.memory}%`,
                  color: "bg-green-600"
                },
                { 
                  icon: Database, 
                  label: "Disque", 
                  value: `${systemMetrics.disk}%`,
                  color: "bg-green-600"
                },
                { 
                  icon: Wifi, 
                  label: "Réseau", 
                  value: `${systemMetrics.network} MB/s`,
                  color: "bg-green-600"
                }
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                      <metric.icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
                  </div>
                  <p className="text-gray-700 font-medium">{metric.label}</p>
                </motion.div>
              ))}
            </div>

            {/* System Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Informations système</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Temps de fonctionnement</span>
                    <span className="font-medium">{systemMetrics.uptime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Utilisateurs actifs</span>
                    <span className="font-medium">{systemMetrics.activeUsers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sessions actives</span>
                    <span className="font-medium">{systemMetrics.activeSessions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Taille base de données</span>
                    <span className="font-medium">{systemMetrics.databaseSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dernière sauvegarde</span>
                    <span className="font-medium">{systemMetrics.lastBackup}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">Actions rapides</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Redémarrer les services', icon: RefreshCw },
                    { label: 'Lancer une sauvegarde', icon: Database },
                    { label: 'Nettoyer les logs', icon: Settings },
                    { label: 'Vérifier les mises à jour', icon: CheckCircle }
                  ].map((action, index) => (
                    <button
                      key={index}
                      className="w-full flex items-center space-x-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
                    >
                      <action.icon className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-gray-900">{action.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {/* Services Tab */}
        {selectedTab === 'services' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Server className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">État des services</h3>
            </div>
            <div className="space-y-4">
              {systemServices.map((service, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      service.status === 'running' ? 'bg-green-500' :
                      service.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <h4 className="font-medium text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-600">Uptime: {service.uptime}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    service.status === 'running' ? 'bg-green-100 text-green-700' :
                    service.status === 'warning' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {service.status === 'running' ? 'En cours' : 
                     service.status === 'warning' ? 'Attention' : 'Arrêté'}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Database Tab */}
        {selectedTab === 'database' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Database className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Gestion de la base de données</h3>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Statistiques</h4>
                <div className="space-y-3">
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Taille totale</span>
                    <span className="font-medium">2.3 GB</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Tables</span>
                    <span className="font-medium">47</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Index</span>
                    <span className="font-medium">156</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Actions</h4>
                <div className="space-y-3">
                  <button className="w-full p-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg transition-colors text-left font-medium">
                    Optimiser la base de données
                  </button>
                  <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-lg transition-colors text-left font-medium">
                    Exporter les données
                  </button>
                  <button className="w-full p-3 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-lg transition-colors text-left font-medium">
                    Analyser les performances
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Logs Tab */}
        {selectedTab === 'logs' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <Settings className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Logs système récents</h3>
            </div>
            <div className="space-y-3">
              {recentLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    log.level === 'INFO' ? 'bg-blue-500' :
                    log.level === 'WARN' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <span className="text-sm text-gray-500">{log.time}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        log.level === 'INFO' ? 'bg-blue-100 text-blue-700' :
                        log.level === 'WARN' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {log.level}
                      </span>
                    </div>
                    <p className="text-gray-900">{log.message}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}