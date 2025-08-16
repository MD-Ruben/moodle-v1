'use client'

import { useState } from 'react'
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

  const quickStats = [
    {
      title: "Utilisateurs Actifs",
      value: "342",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "emerald",
      bgGradient: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Cours Complétés",
      value: "89",
      change: "+8%",
      trend: "up",
      icon: BookOpen,
      color: "blue",
      bgGradient: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "Revenus Mensuels",
      value: "€12,450",
      change: "+15%",
      trend: "up",
      icon: TrendingUp,
      color: "amber",
      bgGradient: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "Taux de Satisfaction",
      value: "94%",
      change: "+3%",
      trend: "up",
      icon: Star,
      color: "rose",
      bgGradient: "from-rose-500/10 to-pink-500/10"
    }
  ]

  const systemMetrics = [
    { label: "CPU", value: 45, color: "success", icon: Zap },
    { label: "RAM", value: 67, color: "warning", icon: HardDrive },
    { label: "Stockage", value: 23, color: "success", icon: Server },
    { label: "Réseau", value: 89, color: "primary", icon: Wifi }
  ]

  const recentUsers = [
    {
      id: 1,
      name: "Pierre Martin",
      email: "pierre@exemple.com",
      role: "Étudiant",
      status: "active",
      avatar: "PM",
      joinDate: "2024-01-15",
      lastActive: "Il y a 2h"
    },
    {
      id: 2,
      name: "Marie Dubois",
      email: "marie@exemple.com",
      role: "Enseignant",
      status: "active",
      avatar: "MD",
      joinDate: "2024-01-14",
      lastActive: "Il y a 1h"
    },
    {
      id: 3,
      name: "Jean Leroy",
      email: "jean@exemple.com",
      role: "Étudiant",
      status: "pending",
      avatar: "JL",
      joinDate: "2024-01-13",
      lastActive: "Il y a 5h"
    }
  ]

  const recentActivities = [
    { 
      type: "user", 
      title: "Nouvel utilisateur inscrit", 
      user: "Pierre Martin",
      time: "Il y a 5min",
      icon: UserPlus,
      color: "success"
    },
    { 
      type: "course", 
      title: "Cours publié", 
      user: "Marie Dubois",
      time: "Il y a 15min",
      icon: BookOpen,
      color: "primary"
    },
    { 
      type: "system", 
      title: "Sauvegarde complétée", 
      user: "Système",
      time: "Il y a 1h",
      icon: Shield,
      color: "secondary"
    },
    { 
      type: "achievement", 
      title: "Certification obtenue", 
      user: "Sophie Laurent",
      time: "Il y a 2h",
      icon: Award,
      color: "warning"
    }
  ]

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
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Bonjour {adminData.name.split(' ')[0]} ! 👋
              </h2>
              <p className="text-gray-600">
                Voici un aperçu de votre plateforme aujourd'hui
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setShowUserModal(true)}
                color="success"
                startContent={<UserPlus className="w-4 h-4" />}
                className="bg-gradient-to-r from-emerald-500 to-teal-500"
              >
                Nouvel utilisateur
              </Button>
              <Button
                variant="bordered"
                startContent={<Database className="w-4 h-4" />}
              >
                Sauvegarde
              </Button>
              <Link href="/system/manage">
                <Button
                  variant="bordered"
                  startContent={<Settings className="w-4 h-4" />}
                >
                  Système
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="relative overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient}`}></div>
                <CardBody className="relative p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <div className="flex items-center mt-2">
                        {stat.trend === 'up' ? (
                          <ArrowUp className="w-4 h-4 text-emerald-500 mr-1" />
                        ) : (
                          <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm font-medium ${
                          stat.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                        }`}>
                          {stat.change}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">vs mois dernier</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardBody>
              </Card>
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
                      {recentUsers.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <Avatar 
                                name={user.avatar}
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
                              color={user.role === 'Enseignant' ? 'primary' : 'default'}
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
                            {user.lastActive}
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
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/50 hover:bg-gray-100/50 transition-colors">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-${activity.color}-100`}>
                        <activity.icon className={`w-4 h-4 text-${activity.color}-600`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{activity.title}</p>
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

      {/* Modal Nouvel Utilisateur avec NextUI */}
      <Modal 
        isOpen={showUserModal} 
        onOpenChange={setShowUserModal}
        placement="center"
        backdrop="opaque"
        size="lg"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold">Créer un nouvel utilisateur</span>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Nom complet"
                      placeholder="Entrez le nom complet"
                      variant="bordered"
                      color="success"
                      startContent={<User className="w-4 h-4 text-gray-400" />}
                    />
                    
                    <Input
                      label="Email"
                      placeholder="email@exemple.com"
                      type="email"
                      variant="bordered"
                      color="success"
                      startContent={<MessageSquare className="w-4 h-4 text-gray-400" />}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                      label="Rôle"
                      placeholder="Sélectionnez un rôle"
                      variant="bordered"
                      color="success"
                      startContent={<Shield className="w-4 h-4 text-gray-400" />}
                    >
                      <SelectItem key="student" value="student">
                        Étudiant
                      </SelectItem>
                      <SelectItem key="teacher" value="teacher">
                        Enseignant
                      </SelectItem>
                      <SelectItem key="admin" value="admin">
                        Administrateur
                      </SelectItem>
                    </Select>
                    
                    <Input
                      label="Mot de passe temporaire"
                      placeholder="Entrez un mot de passe"
                      type="password"
                      variant="bordered"
                      color="success"
                      startContent={<Settings className="w-4 h-4 text-gray-400" />}
                    />
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button 
                  color="danger" 
                  variant="light" 
                  onPress={onClose}
                >
                  Annuler
                </Button>
                <Button 
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white"
                  onPress={() => {
                    console.log('Création utilisateur')
                    onClose()
                  }}
                  startContent={<UserPlus className="w-4 h-4" />}
                >
                  Créer l'utilisateur
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  )
}