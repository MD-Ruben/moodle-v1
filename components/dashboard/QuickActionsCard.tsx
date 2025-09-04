'use client'

import { motion } from 'framer-motion'
import { Zap, ChevronRight, LucideIcon } from 'lucide-react'
import Link from 'next/link'

interface QuickAction {
  icon: LucideIcon
  label: string
  href: string
  color: 'emerald' | 'blue' | 'amber' | 'purple' | 'rose' | 'green' | 'indigo'
}

interface QuickActionsCardProps {
  title?: string
  actions: QuickAction[]
  delay?: number
}

export default function QuickActionsCard({ 
  title = "Actions rapides", 
  actions,
  delay = 0 
}: QuickActionsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      className="klassci-card"
    >
      <div className="klassci-card-header">
        <h3 className="klassci-card-title">
          <Zap className="w-5 h-5" />
          {title}
        </h3>
      </div>
      <div className="klassci-card-body space-y-3">
        {actions.length === 0 ? (
          <div className="text-center py-8">
            <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">Aucune action disponible</p>
            <p className="text-sm text-gray-400">Les actions apparaîtront ici</p>
          </div>
        ) : (
          actions.map((action, index) => (
            <Link key={index} href={action.href}>
              <div className="klassci-card bg-gray-50/50 hover:bg-gray-100/50 border-0 cursor-pointer transition-all">
                <div className="flex items-center space-x-3 p-4">
                  <div className={`w-8 h-8 bg-gradient-to-r from-${action.color}-500 to-${action.color}-600 rounded-lg flex items-center justify-center`}>
                    <action.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-medium flex-1">{action.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </motion.div>
  )
}