import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération du planning enseignant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'enseignant connecté
    const teacher_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir le planning de l'enseignant
    const scheduleQuery = `
      SELECT 
        cs.title,
        cs.scheduled_time as time,
        cs.type,
        cs.participants,
        c.title as course_title
      FROM course_schedule cs
      JOIN courses c ON cs.course_id = c.id
      WHERE c.teacher_id = $1
        AND cs.scheduled_date = CURRENT_DATE
      ORDER BY cs.scheduled_time ASC
    `
    
    const scheduleResult = await pool.query(scheduleQuery, [teacher_id])
    
    console.log(`${scheduleResult.rows.length} événements trouvés dans le planning enseignant`)
    
    return NextResponse.json(scheduleResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération du planning enseignant:', error)
    return NextResponse.json([], { status: 500 })
  }
}