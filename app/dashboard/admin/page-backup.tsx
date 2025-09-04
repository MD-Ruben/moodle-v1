'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Calendar,
  Star,
  Settings,
  UserPlus,
  FileText,
  MessageSquare,
  Award,
  TrendingUp,
  Bell,
  LogOut,
  ChevronRight,
  BarChart3,
  Shield,
  Database,
  Activity,
  Sparkles,
  User,
  Eye,
  Edit,
  Search,
  Filter,
  MoreVertical,
  ArrowUp,
  ArrowDown,
  Zap,
  Globe,
  Wifi,
  Server,
  HardDrive
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Input,
  Select,
  SelectItem,
  Card,
  CardBody,
  CardHeader,
  Chip,
  Avatar,
  Progress,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
  Divider,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell
} from '@nextui-org/react'

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week')
  const [showUserModal, setShowUserModal] = useState(false)
  const [quickStatsData, setQuickStatsData] = useState(null)
  const [systemMetricsData, setSystemMetricsData] = useState(null)
  const [recentUsersData, setRecentUsersData] = useState([])
  const [recentActivitiesData, setRecentActivitiesData] = useState([])
  const [loading, setLoading] = useState(true)

  // Fonction pour récupérer les données depuis l'API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, usersRes, activitiesRes] = await Promise.all([
          fetch('/api/admin/stats'),
          fetch('/api/admin/recent-users'),
          fetch('/api/admin/recent-activities')
        ])

        const stats = await statsRes.json()
        const users = await usersRes.json()
        const activities = await activitiesRes.json()

        setQuickStatsData(stats.quick_stats)
        setSystemMetricsData(stats.system_metrics)
        setRecentUsersData(users)
        setRecentActivitiesData(activities)
        setLoading(false)
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Mock data pour l'administrateur
  const adminData = {
    name: "Sophie Bernard",
    title: "Administrateur Système",
    avatar: "/logo.png",
    stats: {
      totalUsers: 684,
      activeCourses: 156,
      systemUptime: 99.8,
      monthlyGrowth: 24
    }
  }

  const quickStats = quickStatsData ? [
    {
      title: "Utilisateurs Actifs",
      value: quickStatsData.active_users.toString(),
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Cours Complétés",
      value: quickStatsData.completed_courses.toString(),
      change: "+8%",
      trend: "up",
      icon: BookOpen,
      color: "blue",
      bgGradient: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Revenus Mensuels",
      value: `€${quickStatsData.monthly_revenue.toLocaleString()}`,
      change: "+15%",
      trend: "up",
      icon: TrendingUp,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Taux de Satisfaction",
      value: `${quickStatsData.satisfaction_rate}%`,
      change: "+3%",
      trend: "up",
      icon: Star,
      color: "rose",
      bgGradient: "from-rose-500/10 to-pink-500/10"
    }
  ] : []

  const systemMetrics = systemMetricsData ? [
    { label: "CPU", value: systemMetricsData.cpu_usage, color: systemMetricsData.cpu_usage > 80 ? "danger" : systemMetricsData.cpu_usage > 60 ? "warning" : "success", icon: Zap },
    { label: "RAM", value: systemMetricsData.ram_usage, color: systemMetricsData.ram_usage > 80 ? "danger" : systemMetricsData.ram_usage > 60 ? "warning" : "success", icon: HardDrive },
    { label: "Stockage", value: systemMetricsData.storage_usage, color: systemMetricsData.storage_usage > 80 ? "danger" : systemMetricsData.storage_usage > 60 ? "warning" : "success", icon: Server },
    { label: "Réseau", value: systemMetricsData.network_usage, color: systemMetricsData.network_usage > 80 ? "danger" : systemMetricsData.network_usage > 60 ? "warning" : "success", icon: Wifi }
  ] : []

  // Les données viennent maintenant de l'API via recentUsersData

  // Les données viennent maintenant de l'API via recentActivitiesData

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-gray-100">
      {/* Header moderne */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <Image
                  src="/logo.png"
                  alt="ES BTP Logo"
                  width={48}
                  height={48}
                  className="relative rounded-xl"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  ES BTP Admin
                </h1>
                <p className="text-sm text-gray-600">Tableau de bord administrateur</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Recherche rapide */}
              <div className="hidden md:block">
                <Input
                  placeholder="Recherche rapide..."
                  startContent={<Search className="w-4 h-4 text-gray-400" />}
                  className="w-64"
                  variant="bordered"
                  radius="lg"
                />
              </div>

              {/* Notifications */}
              <Badge content="3" color="danger" size="sm">
                <Button isIconOnly variant="light" className="text-gray-600">
                  <Bell className="w-5 h-5" />
                </Button>
              </Badge>

              {/* Profile utilisateur */}
              <Dropdown>
                <DropdownTrigger>
                  <div className="flex items-center space-x-3 cursor-pointer">
                    <Avatar 
                      name={adminData.name.split(' ').map(n => n[0]).join('')}
                      className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                      size="sm"
                    />
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-semibold">{adminData.name}</p>
                      <p className="text-xs text-gray-500">{adminData.title}</p>
                    </div>
                  </div>
                </DropdownTrigger>
                <DropdownMenu>
                  <DropdownItem key="profile" startContent={<User className="w-4 h-4" />}>
                    Mon profil
                  </DropdownItem>
                  <DropdownItem key="settings" startContent={<Settings className="w-4 h-4" />}>
                    Paramètres
                  </DropdownItem>
                  <DropdownItem key="logout" startContent={<LogOut className="w-4 h-4" />} color="danger">
                    Déconnexion
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Section d'accueil */}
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
              Bienvenue {adminData.name.split(' ')[0]}, voici l'état de votre plateforme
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

        {/* Statistiques rapides */}
        <div className="klassci-stats-grid">
          {quickStats.map((stat, index) => (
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

        {/* Grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Colonne principale */}
          <div className="lg:col-span-2 space-y-8">
            {/* Métriques système */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Performances système</h3>
                  </div>
                  <Chip variant="flat" color="success" size="sm">En ligne</Chip>
                </CardHeader>
                <CardBody>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {systemMetrics.map((metric, index) => (
                      <div key={metric.label} className="text-center">
                        <div className="flex items-center justify-center mb-3">
                          <metric.icon className="w-5 h-5 text-gray-600 mr-2" />
                          <span className="text-sm font-medium text-gray-600">{metric.label}</span>
                        </div>
                        <Progress 
                          value={metric.value} 
                          color={metric.color}
                          className="mb-2"
                          size="md"
                        />
                        <p className="text-sm font-semibold">{metric.value}%</p>
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Utilisateurs récents */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Utilisateurs récents</h3>
                  </div>
                  <Button variant="light" size="sm" endContent={<ChevronRight className="w-4 h-4" />}>
                    Voir tous
                  </Button>
                </CardHeader>
                <CardBody className="p-0">
                  <Table removeWrapper aria-label="Utilisateurs récents">
                    <TableHeader>
                      <TableColumn>Utilisateur</TableColumn>
                      <TableColumn>Rôle</TableColumn>
                      <TableColumn>Statut</TableColumn>
                      <TableColumn>Dernière activité</TableColumn>
                      <TableColumn>Actions</TableColumn>
                    </TableHeader>
                    <TableBody>
                      {recentUsersData.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <Avatar 
                                src={user.avatar}
                                className="bg-gradient-to-r from-gray-600 to-gray-700 text-white"
                                size="sm"
                              />
                              <div>
                                <p className="font-semibold">{user.name}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              size="sm" 
                              variant="flat"
                              color={user.role === 'teacher' ? 'primary' : 'default'}
                            >
                              {user.role}
                            </Chip>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              size="sm" 
                              color={user.status === 'active' ? 'success' : 'warning'}
                              variant="flat"
                            >
                              {user.status === 'active' ? 'Actif' : 'En attente'}
                            </Chip>
                          </TableCell>
                          <TableCell className="text-sm text-gray-600">
                            {user.joinDate}
                          </TableCell>
                          <TableCell>
                            <Dropdown>
                              <DropdownTrigger>
                                <Button isIconOnly variant="light" size="sm">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownTrigger>
                              <DropdownMenu>
                                <DropdownItem startContent={<Eye className="w-4 h-4" />}>
                                  Voir détails
                                </DropdownItem>
                                <DropdownItem startContent={<Edit className="w-4 h-4" />}>
                                  Modifier
                                </DropdownItem>
                                <DropdownItem startContent={<MessageSquare className="w-4 h-4" />}>
                                  Envoyer message
                                </DropdownItem>
                              </DropdownMenu>
                            </Dropdown>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardBody>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Activités récentes */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Activités récentes</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-4">
                  {recentActivitiesData.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                        <Activity className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.user}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </CardBody>
              </Card>
            </motion.div>

            {/* Actions rapides */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold">Actions rapides</h3>
                  </div>
                </CardHeader>
                <CardBody className="space-y-3">
                  {[
                    { icon: Users, label: "Gestion utilisateurs", href: "/users/manage", color: "emerald" },
                    { icon: BarChart3, label: "Rapports d'activité", href: "/reports", color: "blue" },
                    { icon: Shield, label: "Sécurité", href: "/security", color: "amber" },
                    { icon: Database, label: "Base de données", href: "/database", color: "purple" }
                  ].map((action, index) => (
                    <Link key={index} href={action.href}>
                      <Card isPressable className="border-0 bg-gray-50/50 hover:bg-gray-100/50">
                        <CardBody className="flex-row items-center space-x-3 p-4">
                          <div className={`w-8 h-8 bg-gradient-to-r from-${action.color}-500 to-${action.color}-600 rounded-lg flex items-center justify-center`}>
                            <action.icon className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-medium flex-1">{action.label}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        </CardBody>
                      </Card>
                    </Link>
                  ))}
                </CardBody>
              </Card>
            </motion.div>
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