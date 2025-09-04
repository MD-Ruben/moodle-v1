import { Client } from 'pg'

// Types pour les activités
export type ActivityType = 
  | 'user_created' 
  | 'user_login' 
  | 'user_logout'
  | 'course_enrolled' 
  | 'course_completed' 
  | 'course_created'
  | 'profile_updated'
  | 'system_backup'
  | 'achievement_earned'

export interface ActivityData {
  user_id: string
  activity_type: ActivityType
  description: string
  metadata?: Record<string, any>
}

class ActivityService {
  private async getDbClient() {
    const client = new Client({
      host: 'localhost',
      port: 54333,
      database: 'postgres',
      user: 'postgres',
      password: 'postgres',
    })
    await client.connect()
    return client
  }

  // Créer une nouvelle activité
  async createActivity(data: ActivityData) {
    const client = await this.getDbClient()
    
    try {
      const query = `
        INSERT INTO recent_activities (user_id, activity_type, description, metadata, created_at)
        VALUES ($1, $2, $3, $4, NOW())
        RETURNING *
      `
      
      const result = await client.query(query, [
        data.user_id,
        data.activity_type,
        data.description,
        data.metadata ? JSON.stringify(data.metadata) : null
      ])

      return result.rows[0]
    } finally {
      await client.end()
    }
  }

  // Récupérer les activités récentes
  async getRecentActivities(limit: number = 20) {
    const client = await this.getDbClient()
    
    try {
      const query = `
        SELECT 
          ra.id,
          ra.activity_type,
          ra.description,
          ra.metadata,
          ra.created_at,
          p.first_name,
          p.last_name,
          p.avatar_url
        FROM recent_activities ra
        JOIN profiles p ON ra.user_id = p.id
        ORDER BY ra.created_at DESC 
        LIMIT $1
      `

      const result = await client.query(query, [limit])
      
      return result.rows.map(activity => ({
        id: activity.id,
        user: `${activity.first_name} ${activity.last_name}`,
        action: activity.description,
        time: new Date(activity.created_at).toLocaleString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        type: activity.activity_type,
        metadata: activity.metadata ? JSON.parse(activity.metadata) : null,
        avatar: activity.avatar_url || `https://ui-avatars.com/api/?name=${activity.first_name}+${activity.last_name}&background=0D8ABC&color=fff`
      }))
    } finally {
      await client.end()
    }
  }

  // Méthodes utilitaires pour créer des activités communes
  async logUserLogin(userId: string, userDisplayName: string) {
    return this.createActivity({
      user_id: userId,
      activity_type: 'user_login',
      description: `${userDisplayName} s'est connecté à la plateforme`
    })
  }

  async logUserCreated(userId: string, userDisplayName: string, createdByUserId: string) {
    return this.createActivity({
      user_id: createdByUserId,
      activity_type: 'user_created',
      description: `A créé l'utilisateur ${userDisplayName}`,
      metadata: { target_user_id: userId }
    })
  }

  async logCourseEnrollment(userId: string, userDisplayName: string, courseName: string) {
    return this.createActivity({
      user_id: userId,
      activity_type: 'course_enrolled',
      description: `${userDisplayName} s'est inscrit au cours "${courseName}"`,
      metadata: { course_name: courseName }
    })
  }

  async logCourseCompleted(userId: string, userDisplayName: string, courseName: string) {
    return this.createActivity({
      user_id: userId,
      activity_type: 'course_completed',
      description: `${userDisplayName} a terminé le cours "${courseName}"`,
      metadata: { course_name: courseName }
    })
  }

  async logProfileUpdated(userId: string, userDisplayName: string) {
    return this.createActivity({
      user_id: userId,
      activity_type: 'profile_updated',
      description: `${userDisplayName} a mis à jour son profil`
    })
  }
}

export const activityService = new ActivityService()