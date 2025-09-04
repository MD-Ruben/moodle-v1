'use client'

import { useState } from 'react'
import { Search, Bell } from 'lucide-react'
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

interface DashboardNavbarProps {
  user: {
    name: string
    role: string
    initials: string
  }
  title: string
  subtitle: string
  onSearch?: (query: string) => void
  searchPlaceholder?: string
  showSearch?: boolean
  showNotifications?: boolean
  notificationCount?: number
}

export default function DashboardNavbar({
  user,
  title,
  subtitle,
  onSearch,
  searchPlaceholder = "Rechercher...",
  showSearch = true,
  showNotifications = true,
  notificationCount = 0
}: DashboardNavbarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <div className="relative w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="w-6 h-6 text-white font-bold">K</span>
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                {title}
              </h1>
              <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Recherche rapide */}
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

            {/* Notifications */}
            {showNotifications && (
              <Badge content={notificationCount} color="danger" size="sm" isInvisible={notificationCount === 0}>
                <Button isIconOnly variant="light" className="text-gray-600">
                  <Bell className="w-5 h-5" />
                </Button>
              </Badge>
            )}

            {/* Profile utilisateur */}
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
                <DropdownItem key="profile">
                  Mon profil
                </DropdownItem>
                <DropdownItem key="settings">
                  Paramètres
                </DropdownItem>
                <DropdownItem key="logout" color="danger">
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