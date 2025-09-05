import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des statistiques étudiant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'étudiant connecté
    const student_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les statistiques de l'étudiant
    const statsQuery = `
      SELECT 
        COUNT(CASE WHEN e.status = 'completed' THEN 1 END) as courses_completed,
        COUNT(CASE WHEN e.status = 'in_progress' THEN 1 END) as courses_in_progress,
        COALESCE(AVG(g.grade), 0) as average_grade,
        COALESCE(SUM(ca.study_hours), 0) as study_hours
      FROM enrollments e
      LEFT JOIN grades g ON e.course_id = g.course_id AND e.student_id = g.student_id
      LEFT JOIN course_activities ca ON e.course_id = ca.course_id AND e.student_id = ca.student_id
      WHERE e.student_id = $1
    `
    
    const statsResult = await pool.query(statsQuery, [student_id])
    
    const quick_stats = {
      courses_completed: parseInt(statsResult.rows[0]?.courses_completed || '0'),
      courses_in_progress: parseInt(statsResult.rows[0]?.courses_in_progress || '0'),
      average_grade: parseFloat(statsResult.rows[0]?.average_grade || '0'),
      study_hours: parseInt(statsResult.rows[0]?.study_hours || '0')
    }

    console.log('Statistiques étudiant récupérées:', quick_stats)
    
    return NextResponse.json({
      success: true,
      quick_stats
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques étudiant:', error)
    return NextResponse.json({
      error: 'Erreur lors de la récupération des statistiques',
      quick_stats: {
        courses_completed: 0,
        courses_in_progress: 0,
        average_grade: 0,
        study_hours: 0
      }
    }, { status: 500 })
  }
}