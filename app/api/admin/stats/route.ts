import { NextResponse } from 'next/server'
import { Client } from 'pg'

export async function GET() {
  let client

  try {
    client = new Client({
      host: 'localhost',
      port: 54333,
      database: 'postgres',
      user: 'postgres',
      password: 'postgres',
      connectionTimeoutMillis: 3000, // 3 secondes de timeout
    })

    await client.connect()

    // Récupérer les statistiques principales basées sur les vraies données
    const statsQuery = `
      SELECT 
        (SELECT COUNT(*) FROM profiles WHERE is_active = true) as active_users,
        (SELECT COUNT(*) FROM course_enrollments WHERE status = 'completed') as completed_courses,
        (SELECT COALESCE(SUM(amount), 0) FROM revenue_stats WHERE month = TO_CHAR(CURRENT_DATE, 'YYYY-MM')) as monthly_revenue,
        (SELECT 
          CASE 
            WHEN COUNT(*) = 0 THEN 0 
            ELSE ROUND(AVG(CASE WHEN status = 'completed' THEN 100 ELSE 0 END))
          END 
        FROM course_enrollments) as satisfaction_rate
    `

    const statsResult = await client.query(statsQuery)
    const stats = statsResult.rows[0]

    // Récupérer les métriques système (simulées)
    const systemMetrics = {
      cpu_usage: Math.floor(Math.random() * 30) + 20, // 20-50%
      ram_usage: Math.floor(Math.random() * 20) + 60, // 60-80%
      storage_usage: Math.floor(Math.random() * 15) + 45, // 45-60%
      network_usage: Math.floor(Math.random() * 40) + 10, // 10-50%
    }

    await client.end()

    return NextResponse.json({
      quick_stats: {
        active_users: parseInt(stats.active_users),
        completed_courses: parseInt(stats.completed_courses),
        monthly_revenue: parseFloat(stats.monthly_revenue),
        satisfaction_rate: stats.satisfaction_rate
      },
      system_metrics: systemMetrics
    })

  } catch (error) {
    console.error('Erreur de connexion PostgreSQL:', error)
    
    if (client) {
      try {
        await client.end()
      } catch (closeError) {
        console.error('Erreur fermeture connexion:', closeError)
      }
    }

    return NextResponse.json(
      { 
        error: 'Erreur de connexion à la base de données', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}