'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'
import { LiquidGlassCard } from './LiquidGlass'

interface LiquidGlassStatCardProps {
  title: string
  value: string | number
  trend?: 'up' | 'down' | 'neutral'
  change?: string
  icon: ReactNode
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red'
  delay?: number
}

export const LiquidGlassStatCard = ({
  title,
  value,
  trend = 'neutral',
  change,
  icon,
  color = 'blue',
  delay = 0
}: LiquidGlassStatCardProps) => {
  const getColorClasses = () => {
    switch (color) {
      case 'green': return 'from-green-400/20 to-emerald-400/20'
      case 'purple': return 'from-purple-400/20 to-violet-400/20'
      case 'orange': return 'from-orange-400/20 to-amber-400/20'
      case 'red': return 'from-red-400/20 to-rose-400/20'
      default: return 'from-blue-400/20 to-indigo-400/20'
    }
  }

  const getIconColorClasses = () => {
    switch (color) {
      case 'green': return 'text-green-300'
      case 'purple': return 'text-purple-300'
      case 'orange': return 'text-orange-300'
      case 'red': return 'text-red-300'
      default: return 'text-blue-300'
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'text-green-300'
      case 'down': return 'text-red-300'
      default: return 'text-blue-300'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="group"
    >
      <LiquidGlassCard variant="compact" className="hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-blue-200 text-sm font-medium mb-1">{title}</p>
            <p className="text-white text-3xl font-black mb-2">{value}</p>
            {change && (
              <p className={`text-sm font-semibold ${getTrendColor()}`}>
                {change}
              </p>
            )}
          </div>
          <div className={`w-16 h-16 bg-gradient-to-br ${getColorClasses()} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <div className={getIconColorClasses()}>
              {icon}
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </motion.div>
  )
}

interface LiquidGlassStatsGridProps {
  children: ReactNode
  columns?: 2 | 3 | 4
  className?: string
}

export const LiquidGlassStatsGrid = ({
  children,
  columns = 4,
  className = ''
}: LiquidGlassStatsGridProps) => {
  const getGridClasses = () => {
    switch (columns) {
      case 2: return 'grid-cols-1 md:grid-cols-2'
      case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      case 4: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
      default: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4'
    }
  }

  return (
    <div className={`grid ${getGridClasses()} gap-6 mb-8 ${className}`}>
      {children}
    </div>
  )
}