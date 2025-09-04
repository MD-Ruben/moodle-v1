'use client'

import { motion } from 'framer-motion'
import { Target } from 'lucide-react'
import { Chip } from '@nextui-org/react'

interface Task {
  task: string
  priority: 'high' | 'medium' | 'low'
  dueDate: string
}

interface TasksCardProps {
  title?: string
  tasks: Task[]
  delay?: number
}

export default function TasksCard({ 
  title = "Tâches en attente", 
  tasks,
  delay = 0 
}: TasksCardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'medium': return 'warning'
      case 'low': return 'success'
      default: return 'default'
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Urgent'
      case 'medium': return 'Moyen'
      case 'low': return 'Faible'
      default: return priority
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
          <Target className="w-5 h-5" />
          {title}
        </h3>
      </div>
      <div className="klassci-card-body">
        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">Aucune tâche en attente</p>
            <p className="text-sm text-gray-400">Toutes vos tâches sont terminées</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task, index) => (
              <div key={index} className="klassci-card bg-gradient-to-r from-amber-50 to-orange-50 border-0">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{task.task}</p>
                      <p className="text-sm text-gray-600">{task.dueDate}</p>
                    </div>
                    <Chip 
                      size="sm" 
                      color={getPriorityColor(task.priority) as any}
                      variant="flat"
                    >
                      {getPriorityLabel(task.priority)}
                    </Chip>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}