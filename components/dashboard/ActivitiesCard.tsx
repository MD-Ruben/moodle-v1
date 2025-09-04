'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Users, FileText, MessageSquare, Star, Activity } from 'lucide-react'

interface RecentActivity {
  type: 'student' | 'assignment' | 'message' | 'grade' | 'general'
  title: string
  course?: string
  time: string
}

interface ActivitiesCardProps {
  title?: string
  activities: RecentActivity[]
  delay?: number
}

export default function ActivitiesCard({ 
  title = "Activités récentes", 
  activities,
  delay = 0 
}: ActivitiesCardProps) {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'student': return Users
      case 'assignment': return FileText
      case 'message': return MessageSquare
      case 'grade': return Star
      default: return Activity
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay }}
      className="klassci-card"
    >
      <div className="klassci-card-header">
        <h3 className="klassci-card-title">
          <TrendingUp className="w-5 h-5" />
          {title}
        </h3>
      </div>
      <div className="klassci-card-body space-y-4">
        {activities.length === 0 ? (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">Aucune activité récente</p>
            <p className="text-sm text-gray-400">Les nouvelles activités apparaîtront ici</p>
          </div>
        ) : (
          activities.map((activity, index) => {
            const ActivityIcon = getActivityIcon(activity.type)
            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-100">
                  <ActivityIcon className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{activity.title}</p>
                  {activity.course && <p className="text-sm text-gray-600">{activity.course}</p>}
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}