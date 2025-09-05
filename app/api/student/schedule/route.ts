import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération du planning étudiant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'étudiant connecté
    const student_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir le planning de l'étudiant
    const scheduleQuery = `
      SELECT 
        cs.title,
        cs.scheduled_time as time,
        cs.type,
        cs.participants,
        c.title as course_title
      FROM course_schedule cs
      JOIN enrollments e ON cs.course_id = e.course_id
      LEFT JOIN courses c ON cs.course_id = c.id
      WHERE e.student_id = $1
        AND cs.scheduled_date = CURRENT_DATE
      ORDER BY cs.scheduled_time ASC
    `
    
    const scheduleResult = await pool.query(scheduleQuery, [student_id])
    
    console.log(`${scheduleResult.rows.length} événements trouvés dans le planning étudiant`)
    
    return NextResponse.json(scheduleResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération du planning étudiant:', error)
    return NextResponse.json([], { status: 500 })
  }
}