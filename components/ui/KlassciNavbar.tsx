'use client'

import { useState } from 'react'
import { Search, Bell, ArrowLeft, Settings, LogOut, User } from 'lucide-react'
import Link from 'next/link'
import { 
  Input,
  Badge,
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem
} from '@nextui-org/react'

interface NavbarUser {
  name: string
  role: string
  initials: string
  avatar?: string
}

interface NavbarProps {
  // Page info
  title: string
  subtitle?: string
  
  // User info
  user: NavbarUser
  
  // Navigation
  showBackButton?: boolean
  backHref?: string
  
  // Search
  showSearch?: boolean
  searchPlaceholder?: string
  onSearch?: (query: string) => void
  
  // Notifications
  showNotifications?: boolean
  notificationCount?: number
  
  // Actions
  actions?: React.ReactNode[]
  
  // Styling
  variant?: 'dashboard' | 'page' | 'auth'
  theme?: 'light' | 'dark'
  
  // Custom icon
  icon?: React.ReactNode
  iconBg?: string
}

export default function KlassciNavbar({
  title,
  subtitle,
  user,
  showBackButton = false,
  backHref = '/',
  showSearch = false,
  searchPlaceholder = "Rechercher...",
  onSearch,
  showNotifications = false,
  notificationCount = 0,
  actions = [],
  variant = 'page',
  theme = 'light',
  icon,
  iconBg = 'from-blue-600 to-purple-600'
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  const getNavbarClass = () => {
    const baseClass = "sticky top-0 z-50"
    
    switch (variant) {
      case 'dashboard':
        return `${baseClass} bg-white/80 backdrop-blur-xl border-b border-gray-200/50`
      case 'page':
        return `${baseClass} bg-white/90 backdrop-blur-xl border-b border-gray-200/30 shadow-sm`
      case 'auth':
        return `${baseClass} bg-white/95 backdrop-blur-2xl border-b border-gray-100`
      default:
        return `${baseClass} bg-white/80 backdrop-blur-xl border-b border-gray-200/50`
    }
  }

  return (
    <header className={getNavbarClass()}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left section */}
          <div className="flex items-center space-x-4">
            {/* Back button */}
            {showBackButton && (
              <Link href={backHref} className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-300">
                <ArrowLeft className="w-6 h-6 text-gray-600" />
              </Link>
            )}
            
            {/* Icon */}
            <div className="relative group">
              <div className={`relative w-12 h-12 bg-gradient-to-r ${iconBg} rounded-xl flex items-center justify-center`}>
                {icon || (
                  <span className="text-white font-bold text-lg">K</span>
                )}
              </div>
            </div>
            
            {/* Title */}
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-gray-500">{subtitle}</p>
              )}
            </div>
          </div>
          
          {/* Right section */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            {showSearch && (
              <div className="hidden md:block">
                <Input
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  startContent={<Search className="w-4 h-4 text-gray-400" />}
                  className="w-64"
                  variant="bordered"
                  radius="lg"
                />
              </div>
            )}

            {/* Custom actions */}
            {actions.map((action, index) => (
              <div key={index}>{action}</div>
            ))}

            {/* Notifications */}
            {showNotifications && (
              <Badge content={notificationCount} color="danger" size="sm" isInvisible={notificationCount === 0}>
                <Button isIconOnly variant="light" className="text-gray-600">
                  <Bell className="w-5 h-5" />
                </Button>
              </Badge>
            )}

            {/* User profile */}
            <Dropdown>
              <DropdownTrigger>
                <div className="flex items-center space-x-3 pl-4 border-l border-gray-200 cursor-pointer">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-xs">{user.initials}</span>
                  </div>
                  <div className="hidden md:block">
                    <p className="text-sm font-medium text-gray-700">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.role}</p>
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
                <DropdownItem key="logout" color="danger" startContent={<LogOut className="w-4 h-4" />}>
                  Déconnexion
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </div>
        </div>
      </div>
    </header>
  )
}