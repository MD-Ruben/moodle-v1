import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des cours étudiants')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'étudiant connecté
    const student_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les cours de l'étudiant
    const coursesQuery = `
      SELECT 
        c.id,
        c.title,
        c.description,
        c.category,
        e.status,
        e.progress,
        u.name as instructor,
        g.grade,
        cs.next_session,
        cl.total_lessons,
        cl.completed_lessons
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      LEFT JOIN users u ON c.teacher_id = u.id
      LEFT JOIN grades g ON e.course_id = g.course_id AND e.student_id = g.student_id
      LEFT JOIN course_schedule cs ON c.id = cs.course_id
      LEFT JOIN (
        SELECT 
          course_id,
          COUNT(*) as total_lessons,
          COUNT(CASE WHEN completed = true THEN 1 END) as completed_lessons
        FROM lessons 
        GROUP BY course_id
      ) cl ON c.id = cl.course_id
      WHERE e.student_id = $1
      ORDER BY e.created_at DESC
    `
    
    const coursesResult = await pool.query(coursesQuery, [student_id])
    
    console.log(`${coursesResult.rows.length} cours trouvés pour l'étudiant`)
    
    return NextResponse.json(coursesResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération des cours étudiants:', error)
    return NextResponse.json([], { status: 500 })
  }
}