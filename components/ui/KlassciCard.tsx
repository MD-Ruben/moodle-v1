'use client'

import { motion } from 'framer-motion'
import { ChevronRight, MoreHorizontal } from 'lucide-react'
import { Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from '@nextui-org/react'

interface CardAction {
  label: string
  icon?: React.ReactNode
  onClick: () => void
  variant?: 'default' | 'danger' | 'warning'
}

interface KlassciCardProps {
  // Content
  title?: string
  subtitle?: string
  children: React.ReactNode
  
  // Header
  icon?: React.ReactNode
  headerAction?: React.ReactNode
  actions?: CardAction[]
  showMoreButton?: boolean
  
  // Styling
  variant?: 'default' | 'elevated' | 'outlined' | 'filled'
  size?: 'sm' | 'md' | 'lg'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  
  // Layout
  orientation?: 'vertical' | 'horizontal'
  
  // Interactions
  isPressable?: boolean
  onPress?: () => void
  href?: string
  
  // Animation
  animate?: boolean
  delay?: number
  
  // Custom styling
  className?: string
  headerClassName?: string
  bodyClassName?: string
}

export default function KlassciCard({
  title,
  subtitle,
  children,
  icon,
  headerAction,
  actions = [],
  showMoreButton = false,
  variant = 'default',
  size = 'md',
  padding = 'md',
  orientation = 'vertical',
  isPressable = false,
  onPress,
  href,
  animate = false,
  delay = 0,
  className = '',
  headerClassName = '',
  bodyClassName = ''
}: KlassciCardProps) {

  const getCardClass = () => {
    let baseClass = 'klassci-card'
    
    if (isPressable) {
      baseClass += ' cursor-pointer hover:shadow-lg hover:scale-[1.02] transition-all duration-300'
    }
    
    switch (variant) {
      case 'elevated':
        baseClass += ' shadow-xl border-0'
        break
      case 'outlined':
        baseClass += ' border-2 border-gray-200 shadow-none'
        break
      case 'filled':
        baseClass += ' bg-gradient-to-br from-blue-50 to-indigo-50 border-0'
        break
      default:
        break
    }
    
    return `${baseClass} ${className}`
  }

  const getHeaderClass = () => {
    let baseClass = 'klassci-card-header'
    
    if (orientation === 'horizontal') {
      baseClass += ' border-r border-b-0'
    }
    
    return `${baseClass} ${headerClassName}`
  }

  const getBodyClass = () => {
    let baseClass = 'klassci-card-body'
    
    switch (padding) {
      case 'none':
        baseClass = baseClass.replace('klassci-card-body', 'p-0')
        break
      case 'sm':
        baseClass = baseClass.replace('klassci-card-body', 'p-4')
        break
      case 'lg':
        baseClass = baseClass.replace('klassci-card-body', 'p-8')
        break
      default:
        break
    }
    
    return `${baseClass} ${bodyClassName}`
  }

  const renderHeader = () => {
    if (!title && !icon && !headerAction && !showMoreButton && actions.length === 0) {
      return null
    }

    return (
      <div className={getHeaderClass()}>
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="flex-shrink-0">
                {icon}
              </div>
            )}
            {(title || subtitle) && (
              <div className="flex-1 min-w-0">
                {title && (
                  <h3 className="klassci-card-title">
                    {title}
                  </h3>
                )}
                {subtitle && (
                  <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
                )}
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {headerAction}
            
            {actions.length > 0 && (
              <Dropdown>
                <DropdownTrigger>
                  <Button isIconOnly variant="light" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownTrigger>
                <DropdownMenu>
                  {actions.map((action, index) => (
                    <DropdownItem
                      key={index}
                      startContent={action.icon}
                      color={action.variant === 'danger' ? 'danger' : action.variant === 'warning' ? 'warning' : 'default'}
                      onPress={action.onClick}
                    >
                      {action.label}
                    </DropdownItem>
                  ))}
                </DropdownMenu>
              </Dropdown>
            )}
            
            {showMoreButton && (
              <Button isIconOnly variant="light" size="sm">
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  const CardWrapper = animate ? motion.div : 'div'
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay }
  } : {}

  const handlePress = () => {
    if (onPress) {
      onPress()
    } else if (href) {
      window.location.href = href
    }
  }

  return (
    <CardWrapper
      className={getCardClass()}
      onClick={isPressable ? handlePress : undefined}
      {...animationProps}
    >
      {renderHeader()}
      <div className={getBodyClass()}>
        {children}
      </div>
    </CardWrapper>
  )
}