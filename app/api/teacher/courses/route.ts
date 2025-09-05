import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des cours enseignant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'enseignant connecté
    const teacher_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les cours de l'enseignant
    const coursesQuery = `
      SELECT 
        c.id,
        c.title,
        c.description,
        c.category,
        c.status,
        COUNT(DISTINCT e.student_id) as students,
        COALESCE(AVG(e.progress), 0) as progress,
        MAX(a.created_at) as last_activity,
        cs.next_session,
        COUNT(CASE WHEN ass.status = 'pending' THEN 1 END) as pending_assignments
      FROM courses c
      LEFT JOIN enrollments e ON c.id = e.course_id
      LEFT JOIN activities a ON c.id = a.course_id
      LEFT JOIN course_schedule cs ON c.id = cs.course_id
      LEFT JOIN assignments ass ON c.id = ass.course_id
      WHERE c.teacher_id = $1
      GROUP BY c.id, c.title, c.description, c.category, c.status, cs.next_session
      ORDER BY c.created_at DESC
    `
    
    const coursesResult = await pool.query(coursesQuery, [teacher_id])
    
    console.log(`${coursesResult.rows.length} cours trouvés pour l'enseignant`)
    
    return NextResponse.json(coursesResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération des cours enseignant:', error)
    return NextResponse.json([], { status: 500 })
  }
}