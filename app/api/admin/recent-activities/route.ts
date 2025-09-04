import { NextResponse } from 'next/server'
import { activityService } from '@/lib/services/activityService'

export async function GET() {
  try {
    const activities = await activityService.getRecentActivities(20)
    return NextResponse.json(activities)
  } catch (error) {
    console.error('Erreur lors de la récupération des activités:', error)
    
    return NextResponse.json(
      { 
        error: 'Erreur de connexion à la base de données', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}