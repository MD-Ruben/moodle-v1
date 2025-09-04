'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  TrendingUp,
  Users,
  BookOpen,
  Activity,
  Calendar,
  Download,
  RefreshCw,
  BarChart3,
  PieChart,
  Clock,
  Server,
  Database,
  Wifi,
  HardDrive
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function AdminStatisticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')

  // Mock data
  const systemStats = {
    totalUsers: 684,
    activeUsers: 542,
    totalCourses: 156,
    activeCourses: 134,
    systemUptime: 99.8,
    storageUsed: 67.5,
    bandwidthUsage: 45.2,
    cpuUsage: 23.8
  }

  const userGrowth = [
    { month: 'Jan', students: 320, teachers: 45, admins: 5 },
    { month: 'Fév', students: 380, teachers: 52, admins: 6 },
    { month: 'Mar', students: 420, teachers: 58, admins: 6 },
    { month: 'Avr', students: 465, teachers: 65, admins: 7 },
    { month: 'Mai', students: 510, teachers: 72, admins: 7 },
    { month: 'Jun', students: 542, teachers: 78, admins: 8 }
  ]

  const courseStats = [
    { category: 'Gros Œuvre', courses: 45, students: 234, completion: 78 },
    { category: 'Second Œuvre', courses: 38, students: 189, completion: 82 },
    { category: 'Génie Civil', courses: 32, students: 156, completion: 75 },
    { category: 'Management', courses: 24, students: 98, completion: 88 },
    { category: 'Sécurité', courses: 17, students: 145, completion: 91 }
  ]

  const systemHealth = [
    { metric: 'CPU', value: systemStats.cpuUsage, status: 'good', color: 'bg-green-500' },
    { metric: 'Mémoire', value: 58.3, status: 'good', color: 'bg-green-500' },
    { metric: 'Stockage', value: systemStats.storageUsed, status: 'warning', color: 'bg-orange-500' },
    { metric: 'Bande passante', value: systemStats.bandwidthUsage, status: 'good', color: 'bg-green-500' }
  ]

  const periods = [
    { value: '24h', label: '24h' },
    { value: '7d', label: '7 jours' },
    { value: '30d', label: '30 jours' },
    { value: '90d', label: '90 jours' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-green-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-2xl border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard/admin" className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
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
                <h1 className="text-2xl font-black text-green-700">Statistiques Système</h1>
                <p className="text-sm font-semibold text-gray-600">Analyse et métriques de la plateforme</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-xl bg-white text-gray-700 focus:ring-2 focus:ring-green-400 focus:border-transparent"
              >
                {periods.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
              
              <button className="flex items-center space-x-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-xl hover:bg-gray-50 transition-all duration-300">
                <RefreshCw className="w-4 h-4" />
                <span>Actualiser</span>
              </button>
              
              <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-all duration-300">
                <Download className="w-4 h-4" />
                <span>Exporter</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {[
            { 
              icon: Users, 
              label: "Utilisateurs actifs", 
              value: systemStats.activeUsers.toString(),
              total: systemStats.totalUsers,
              percentage: Math.round((systemStats.activeUsers / systemStats.totalUsers) * 100)
            },
            { 
              icon: BookOpen, 
              label: "Cours actifs", 
              value: systemStats.activeCourses.toString(),
              total: systemStats.totalCourses,
              percentage: Math.round((systemStats.activeCourses / systemStats.totalCourses) * 100)
            },
            { 
              icon: Activity, 
              label: "Disponibilité", 
              value: `${systemStats.systemUptime}%`,
              total: 100,
              percentage: systemStats.systemUptime
            },
            { 
              icon: HardDrive, 
              label: "Stockage utilisé", 
              value: `${systemStats.storageUsed}%`,
              total: 100,
              percentage: systemStats.storageUsed
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                  <p className="text-sm text-gray-600">sur {stat.total}</p>
                </div>
              </div>
              
              <p className="text-gray-700 font-semibold mb-3">{stat.label}</p>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.percentage}%` }}
                  transition={{ duration: 1.5, delay: 0.5 + index * 0.2 }}
                  className="h-2 bg-green-600 rounded-full"
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* User Growth Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Croissance des utilisateurs</h3>
              </div>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {userGrowth.map((data, index) => (
                <div key={data.month} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-gray-700">{data.month}</span>
                    <span className="text-gray-600">Total: {data.students + data.teachers + data.admins}</span>
                  </div>
                  
                  <div className="flex space-x-1 h-6">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(data.students / (data.students + data.teachers + data.admins)) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="bg-green-500 rounded-l"
                      title={`Étudiants: ${data.students}`}
                    ></motion.div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(data.teachers / (data.students + data.teachers + data.admins)) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
                      className="bg-green-400"
                      title={`Enseignants: ${data.teachers}`}
                    ></motion.div>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(data.admins / (data.students + data.teachers + data.admins)) * 100}%` }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.4 }}
                      className="bg-green-300 rounded-r"
                      title={`Admins: ${data.admins}`}
                    ></motion.div>
                  </div>
                </div>
              ))}
              
              <div className="flex items-center justify-center space-x-6 mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Étudiants</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">Enseignants</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                  <span className="text-sm text-gray-600">Admins</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* System Health */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                  <Server className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Santé du système</h3>
              </div>
              <Activity className="w-5 h-5 text-gray-400" />
            </div>
            
            <div className="space-y-6">
              {systemHealth.map((item, index) => (
                <motion.div
                  key={item.metric}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
                    <span className="font-medium text-gray-700">{item.metric}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className={`h-2 ${item.color} rounded-full`}
                      ></motion.div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                      {item.value}%
                    </span>
                  </div>
                </motion.div>
              ))}
              
              <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-200">
                <div className="flex items-center space-x-2">
                  <Wifi className="w-5 h-5 text-green-600" />
                  <span className="font-semibold text-green-800">Système opérationnel</span>
                </div>
                <p className="text-sm text-green-700 mt-1">
                  Tous les services fonctionnent normalement
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Course Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Statistiques par département</h3>
            </div>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Département</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Cours</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Étudiants</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Taux de completion</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Performance</th>
                </tr>
              </thead>
              <tbody>
                {courseStats.map((dept, index) => (
                  <motion.tr
                    key={dept.category}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900">{dept.category}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-gray-700">{dept.courses}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="text-gray-700">{dept.students}</span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="h-2 bg-green-600 rounded-full"
                            style={{ width: `${dept.completion}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{dept.completion}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        dept.completion >= 85 ? 'bg-green-100 text-green-800' :
                        dept.completion >= 75 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {dept.completion >= 85 ? 'Excellent' :
                         dept.completion >= 75 ? 'Bon' : 'À améliorer'}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}