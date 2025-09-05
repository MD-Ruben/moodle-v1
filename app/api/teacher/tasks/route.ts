import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des tâches enseignant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'enseignant connecté
    const teacher_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les tâches de l'enseignant
    const tasksQuery = `
      SELECT 
        t.title as task,
        t.description,
        t.due_date,
        t.priority,
        t.status,
        c.title as course_title
      FROM tasks t
      LEFT JOIN courses c ON t.course_id = c.id
      WHERE t.teacher_id = $1
        AND t.status IN ('pending', 'in_progress')
      ORDER BY t.due_date ASC, t.priority DESC
    `
    
    const tasksResult = await pool.query(tasksQuery, [teacher_id])
    
    console.log(`${tasksResult.rows.length} tâches trouvées pour l'enseignant`)
    
    return NextResponse.json(tasksResult.rows)
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches enseignant:', error)
    return NextResponse.json([], { status: 500 })
  }
}