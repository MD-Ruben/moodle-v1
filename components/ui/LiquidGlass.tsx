'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface LiquidGlassBackgroundProps {
  children: ReactNode
  variant?: 'default' | 'dark' | 'blue'
  className?: string
}

export const LiquidGlassBackground = ({ 
  children, 
  variant = 'default', 
  className = '' 
}: LiquidGlassBackgroundProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'dark':
        return 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900'
      case 'blue':
        return 'bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900'
      default:
        return 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900'
    }
  }

  return (
    <div className={`min-h-screen relative overflow-hidden ${getVariantClasses()} ${className}`}>
      {/* Advanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 via-indigo-600/20 to-blue-600/20"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-indigo-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-400/30 to-blue-600/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-full blur-2xl animate-pulse"></div>
      </div>

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent"></div>
      </div>

      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

interface LiquidGlassCardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'compact' | 'large'
  blur?: 'sm' | 'md' | 'lg' | 'xl'
  opacity?: number
}

export const LiquidGlassCard = ({ 
  children, 
  className = '', 
  variant = 'default',
  blur = 'lg',
  opacity = 10
}: LiquidGlassCardProps) => {
  const getBlurClass = () => {
    switch (blur) {
      case 'sm': return 'backdrop-blur-sm'
      case 'md': return 'backdrop-blur-md' 
      case 'lg': return 'backdrop-blur-lg'
      case 'xl': return 'backdrop-blur-xl'
      default: return 'backdrop-blur-2xl'
    }
  }

  const getPaddingClass = () => {
    switch (variant) {
      case 'compact': return 'p-4'
      case 'large': return 'p-12'
      default: return 'p-8'
    }
  }

  return (
    <div className={`bg-white/${opacity} ${getBlurClass()} border border-white/20 rounded-3xl ${getPaddingClass()} shadow-2xl ${className}`}>
      {children}
    </div>
  )
}

interface LiquidGlassButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit'
}

export const LiquidGlassButton = ({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button'
}: LiquidGlassButtonProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
      case 'secondary':
        return 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
      case 'ghost':
        return 'bg-transparent text-white hover:bg-white/10'
      default:
        return 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
    }
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'px-4 py-2 text-sm'
      case 'lg': return 'px-8 py-4 text-lg'
      default: return 'px-6 py-3 text-base'
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${getVariantClasses()} ${getSizeClasses()} rounded-xl font-semibold shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm ${className}`}
    >
      {children}
    </motion.button>
  )
}

interface LiquidGlassInputProps {
  label?: string
  placeholder?: string
  type?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  icon?: ReactNode
  required?: boolean
  className?: string
}

export const LiquidGlassInput = ({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  icon,
  required = false,
  className = ''
}: LiquidGlassInputProps) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-blue-200 text-sm font-medium mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm transition-all duration-300"
          placeholder={placeholder}
          required={required}
        />
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

interface LiquidGlassSelectProps {
  label?: string
  options: { value: string; label: string }[]
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void
  icon?: ReactNode
  placeholder?: string
  required?: boolean
  className?: string
}

export const LiquidGlassSelect = ({
  label,
  options,
  value,
  onChange,
  icon,
  placeholder = "Sélectionnez une option",
  required = false,
  className = ''
}: LiquidGlassSelectProps) => {
  return (
    <div className={className}>
      {label && (
        <label className="block text-blue-200 text-sm font-medium mb-2">
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full px-4 py-3 ${icon ? 'pl-12' : 'pl-4'} pr-10
            bg-white/10 backdrop-blur-sm
            border border-white/20
            rounded-xl
            text-white
            focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent
            hover:bg-white/[0.15] hover:border-white/30
            transition-all duration-300
            appearance-none
          `}
        >
          <option value="" disabled className="bg-gray-900 text-gray-300">
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-gray-900 text-white">
              {option.label}
            </option>
          ))}
        </select>
        {icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300">
            {icon}
          </div>
        )}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-blue-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  )
}

interface FloatingOrbeProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'
  color?: 'blue' | 'indigo' | 'purple'
  delay?: number
}

export const FloatingOrbe = ({ 
  size = 'md', 
  position, 
  color = 'blue',
  delay = 0
}: FloatingOrbeProps) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'w-32 h-32'
      case 'md': return 'w-64 h-64'
      case 'lg': return 'w-96 h-96'
      case 'xl': return 'w-128 h-128'
      default: return 'w-64 h-64'
    }
  }

  const getPositionClasses = () => {
    switch (position) {
      case 'top-left': return '-top-20 -left-20'
      case 'top-right': return '-top-20 -right-20'
      case 'bottom-left': return '-bottom-20 -left-20'
      case 'bottom-right': return '-bottom-20 -right-20'
      case 'center': return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'
      default: return '-top-20 -left-20'
    }
  }

  const getColorClasses = () => {
    switch (color) {
      case 'blue': return 'from-blue-400/20 to-blue-600/20'
      case 'indigo': return 'from-indigo-400/20 to-indigo-600/20'
      case 'purple': return 'from-purple-400/20 to-purple-600/20'
      default: return 'from-blue-400/20 to-blue-600/20'
    }
  }

  return (
    <div 
      className={`absolute ${getPositionClasses()} ${getSizeClasses()} bg-gradient-to-br ${getColorClasses()} rounded-full blur-3xl animate-pulse`}
      style={{ animationDelay: `${delay}s` }}
    />
  )
}

interface LiquidGlassStatCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  trend?: {
    value: number
    direction: 'up' | 'down'
  }
  className?: string
}

export const LiquidGlassStatCard = ({
  title,
  value,
  icon,
  trend,
  className = ''
}: LiquidGlassStatCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        {icon && (
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <div className="text-blue-300 w-6 h-6">
              {icon}
            </div>
          </div>
        )}
        {trend && (
          <div className={`flex items-center gap-1 text-sm ${trend.direction === 'up' ? 'text-green-400' : 'text-red-400'}`}>
            <span>{trend.direction === 'up' ? '↗' : '↘'}</span>
            <span>{Math.abs(trend.value)}%</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-blue-200 text-sm font-medium mb-1">{title}</h3>
        <p className="text-white text-2xl font-bold">{value}</p>
      </div>
    </motion.div>
  )
}

interface LiquidGlassStatsGridProps {
  children: ReactNode
  className?: string
}

export const LiquidGlassStatsGrid = ({
  children,
  className = ''
}: LiquidGlassStatsGridProps) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {children}
    </div>
  )
}