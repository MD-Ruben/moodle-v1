'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, BookOpen, Users, FileText } from 'lucide-react'

interface PlanningEvent {
  title: string
  time: string
  participants: number
  type: 'course' | 'meeting' | 'grading'
}

interface PlanningCardProps {
  title?: string
  events: PlanningEvent[]
  delay?: number
}

export default function PlanningCard({ 
  title = "Planning Aujourd'hui", 
  events,
  delay = 0 
}: PlanningCardProps) {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'course': return BookOpen
      case 'meeting': return Users  
      case 'grading': return FileText
      default: return Calendar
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
          <Calendar className="w-5 h-5" />
          {title}
        </h3>
      </div>
      <div className="klassci-card-body space-y-4">
        {events.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">Aucun événement aujourd'hui</p>
            <p className="text-sm text-gray-400">Votre planning est libre</p>
          </div>
        ) : (
          events.map((event, index) => {
            const EventIcon = getEventIcon(event.type)
            return (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50/50 rounded-lg hover:bg-gray-100/50 transition-colors">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-100">
                  <EventIcon className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{event.title}</p>
                  <p className="text-sm text-gray-600 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {event.time} • {event.participants} participants
                  </p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}