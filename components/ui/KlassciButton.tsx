'use client'

import { Button } from '@nextui-org/react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { LucideIcon } from 'lucide-react'

interface KlassciButtonProps {
  // Content
  children: React.ReactNode
  startContent?: React.ReactNode
  endContent?: React.ReactNode
  
  // Behavior
  onPress?: () => void
  href?: string
  type?: 'button' | 'submit' | 'reset'
  
  // Styling
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  radius?: 'none' | 'sm' | 'md' | 'lg' | 'full'
  
  // States
  isDisabled?: boolean
  isLoading?: boolean
  
  // Layout
  fullWidth?: boolean
  isIconOnly?: boolean
  
  // Animation
  animate?: boolean
  delay?: number
  
  // Custom styling
  className?: string
  
  // Icon helpers (for quick icon buttons)
  icon?: LucideIcon
  iconPosition?: 'start' | 'end'
}

export default function KlassciButton({
  children,
  startContent,
  endContent,
  onPress,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  radius = 'lg',
  isDisabled = false,
  isLoading = false,
  fullWidth = false,
  isIconOnly = false,
  animate = false,
  delay = 0,
  className = '',
  icon: IconComponent,
  iconPosition = 'start'
}: KlassciButtonProps) {

  const getButtonClass = () => {
    switch (variant) {
      case 'primary':
        return 'btn-klassci primary'
      case 'secondary':
        return 'btn-klassci secondary'
      case 'danger':
        return 'btn-klassci danger'
      case 'success':
        return 'btn-klassci success'
      case 'warning':
        return 'btn-klassci warning'
      case 'ghost':
        return 'btn-klassci ghost'
      case 'outline':
        return 'btn-klassci outline'
      default:
        return 'btn-klassci primary'
    }
  }

  const renderIcon = () => {
    if (IconComponent) {
      const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'
      return <IconComponent className={iconSize} />
    }
    return null
  }

  const getStartContent = () => {
    if (iconPosition === 'start' && IconComponent) {
      return renderIcon()
    }
    return startContent
  }

  const getEndContent = () => {
    if (iconPosition === 'end' && IconComponent) {
      return renderIcon()
    }
    return endContent
  }

  const buttonProps = {
    type,
    onPress,
    isDisabled,
    isLoading,
    size,
    radius,
    fullWidth: fullWidth,
    isIconOnly,
    startContent: getStartContent(),
    endContent: getEndContent(),
    className: `${getButtonClass()} ${className}`,
    children: isIconOnly ? (IconComponent ? renderIcon() : children) : children
  }

  const ButtonComponent = animate ? motion.div : 'div'
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, delay }
  } : {}

  if (href) {
    return (
      <ButtonComponent {...animationProps}>
        <Link href={href} className={isDisabled ? 'pointer-events-none opacity-50' : ''}>
          <Button {...buttonProps} />
        </Link>
      </ButtonComponent>
    )
  }

  return (
    <ButtonComponent {...animationProps}>
      <Button {...buttonProps} />
    </ButtonComponent>
  )
}

// Preset button variants for common use cases
export function KlassciPrimaryButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="primary" />
}

export function KlassciSecondaryButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="secondary" />
}

export function KlassciDangerButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="danger" />
}

export function KlassciSuccessButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="success" />
}

export function KlassciWarningButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="warning" />
}

export function KlassciGhostButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="ghost" />
}

export function KlassciOutlineButton(props: Omit<KlassciButtonProps, 'variant'>) {
  return <KlassciButton {...props} variant="outline" />
}