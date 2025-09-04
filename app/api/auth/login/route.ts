import { NextRequest, NextResponse } from 'next/server'
import { Pool } from 'pg'

// Configuration PostgreSQL
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'postgres',
  host: process.env.POSTGRES_HOST || 'localhost',
  database: process.env.POSTGRES_DB || 'moodle_es_btp',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  port: parseInt(process.env.POSTGRES_PORT || '5432'),
})

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email et mot de passe requis' },
        { status: 400 }
      )
    }

    // Requête pour vérifier les identifiants
    const query = 'SELECT id, email, name, role FROM users WHERE email = $1 AND password = $2'
    const result = await pool.query(query, [email, password])

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Email ou mot de passe incorrect' },
        { status: 401 }
      )
    }

    const user = result.rows[0]

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      }
    })

  } catch (error) {
    console.error('Erreur authentification:', error)
    return NextResponse.json(
      { error: 'Erreur serveur lors de l\'authentification' },
      { status: 500 }
    )
  }
}