import { NextResponse } from 'next/server'
import { Client } from 'pg'

export async function GET() {
  let client

  try {
    // Connexion directe à PostgreSQL
    client = new Client({
      host: 'localhost',
      port: 54333,
      database: 'postgres',
      user: 'postgres',
      password: 'postgres',
    })

    await client.connect()

    // Requête pour récupérer tous les cours avec leur catégorie et instructeur
    const result = await client.query(`
      SELECT 
        c.id,
        c.title,
        c.description,
        c.level,
        c.is_published,
        c.duration_hours,
        c.created_at,
        cat.name as category_name,
        cat.color as category_color,
        p.first_name as instructor_first_name,
        p.last_name as instructor_last_name
      FROM courses c
      LEFT JOIN categories cat ON c.category_id = cat.id
      LEFT JOIN profiles p ON c.instructor_id = p.id
      ORDER BY c.created_at DESC
    `)

    await client.end()

    return NextResponse.json(result.rows)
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