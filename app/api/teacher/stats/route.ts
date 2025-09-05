import { NextRequest, NextResponse } from 'next/server'
import { pool } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    console.log('Récupération des statistiques enseignant')
    
    // TODO: Remplacer par de vraies requêtes SQL avec l'ID de l'enseignant connecté
    const teacher_id = 1 // À remplacer par l'ID de session
    
    // Requête pour obtenir les statistiques de l'enseignant
    const statsQuery = `
      SELECT 
        COUNT(DISTINCT e.student_id) as total_students,
        COUNT(DISTINCT c.id) as active_courses,
        COALESCE(AVG(cr.rating), 0) as average_rating,
        COALESCE(AVG(
          CASE WHEN e.status = 'completed' THEN 100.0 
               ELSE e.progress END
        ), 0) as completion_rate
      FROM courses c
      LEFT JOIN enrollments e ON c.id = e.course_id
      LEFT JOIN course_ratings cr ON c.id = cr.course_id
      WHERE c.teacher_id = $1
    `
    
    const statsResult = await pool.query(statsQuery, [teacher_id])
    
    const quick_stats = {
      total_students: parseInt(statsResult.rows[0]?.total_students || '0'),
      active_courses: parseInt(statsResult.rows[0]?.active_courses || '0'),
      average_rating: parseFloat(statsResult.rows[0]?.average_rating || '0'),
      completion_rate: parseFloat(statsResult.rows[0]?.completion_rate || '0')
    }

    console.log('Statistiques enseignant récupérées:', quick_stats)
    
    return NextResponse.json({
      success: true,
      quick_stats
    })
  } catch (error) {
    console.error('Erreur lors de la récupération des statistiques enseignant:', error)
    return NextResponse.json({
      error: 'Erreur lors de la récupération des statistiques',
      quick_stats: {
        total_students: 0,
        active_courses: 0,
        average_rating: 0,
        completion_rate: 0
      }
    }, { status: 500 })
  }
}