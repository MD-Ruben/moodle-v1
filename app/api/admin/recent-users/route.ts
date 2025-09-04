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
    })

    await client.connect()

    // Récupérer les utilisateurs récents
    const query = `
      SELECT 
        id,
        first_name,
        last_name,
        email,
        role,
        is_active,
        created_at,
        avatar_url
      FROM profiles 
      ORDER BY created_at DESC 
      LIMIT 10
    `

    const result = await client.query(query)
    
    await client.end()

    const users = result.rows.map(user => ({
      id: user.id,
      name: `${user.first_name} ${user.last_name}`,
      email: user.email,
      role: user.role,
      status: user.is_active ? 'active' : 'inactive',
      joinDate: new Date(user.created_at).toLocaleDateString('fr-FR'),
      avatar: user.avatar_url || `https://ui-avatars.com/api/?name=${user.first_name}+${user.last_name}&background=0D8ABC&color=fff`
    }))

    return NextResponse.json(users)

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