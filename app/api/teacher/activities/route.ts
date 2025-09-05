import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des activités enseignant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'enseignant connecté
    const teacher_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les activités récentes de l'enseignant
    const activitiesQuery = `
      SELECT 
        a.title,
        a.description,
        a.type,
        a.created_at,
        c.title as course_title
      FROM activities a
      JOIN courses c ON a.course_id = c.id
      WHERE c.teacher_id = $1
      ORDER BY a.created_at DESC
      LIMIT 10
    `
    
    const activitiesResult = await pool.query(activitiesQuery, [teacher_id])
    
    console.log(`${activitiesResult.rows.length} activités trouvées pour l'enseignant`)
    
    return NextResponse.json(activitiesResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération des activités enseignant:', error)
    return NextResponse.json([], { status: 500 })
  }
}