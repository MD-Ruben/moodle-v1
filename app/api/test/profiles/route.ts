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

    // Requête pour récupérer tous les profils
    const result = await client.query(`
      SELECT id, first_name, last_name, email, role, is_active, created_at
      FROM profiles
      ORDER BY created_at DESC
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