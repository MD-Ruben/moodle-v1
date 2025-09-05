import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des devoirs étudiants')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'étudiant connecté
    const student_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les devoirs de l'étudiant
    const assignmentsQuery = `
      SELECT 
        a.title as task,
        a.description,
        a.due_date,
        a.priority,
        a.status,
        c.title as course_title
      FROM assignments a
      JOIN enrollments e ON a.course_id = e.course_id
      LEFT JOIN courses c ON a.course_id = c.id
      WHERE e.student_id = $1
        AND a.status IN ('pending', 'in_progress')
      ORDER BY a.due_date ASC, a.priority DESC
    `
    
    const assignmentsResult = await pool.query(assignmentsQuery, [student_id])
    
    console.log(`${assignmentsResult.rows.length} devoirs trouvés pour l'étudiant`)
    
    return NextResponse.json(assignmentsResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération des devoirs étudiants:', error)
    return NextResponse.json([], { status: 500 })
  }
}