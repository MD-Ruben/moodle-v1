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

    // Récupérer tous les utilisateurs avec pagination
    const query = `
      SELECT 
        id,
        first_name,
        last_name,
        email,
        role,
        is_active,
        phone,
        created_at,
        avatar_url
      FROM profiles 
      ORDER BY created_at DESC
    `

    const result = await client.query(query)
    
    await client.end()

    const users = result.rows.map(user => ({
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      email: user.email,
      role: user.role,
      isActive: user.is_active,
      phone: user.phone,
      createdAt: user.created_at,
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

export async function POST(request: Request) {
  let client

  try {
    const body = await request.json()
    const { firstName, lastName, email, role, phone } = body

    client = new Client({
      host: 'localhost',
      port: 54333,
      database: 'postgres',
      user: 'postgres',
      password: 'postgres',
    })

    await client.connect()

    // Insérer le nouvel utilisateur
    const query = `
      INSERT INTO profiles (id, first_name, last_name, email, role, phone, is_active, created_at)
      VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, true, NOW())
      RETURNING *
    `

    const result = await client.query(query, [firstName, lastName, email, role, phone])
    
    const newUser = result.rows[0]
    
    // Récupérer l'admin pour créer l'activité
    const adminResult = await client.query('SELECT id FROM profiles WHERE role = $1 LIMIT 1', ['admin'])
    
    await client.end()
    
    // Créer une activité récente pour la création d'utilisateur
    if (adminResult.rows.length > 0) {
      const { activityService } = await import('@/lib/services/activityService')
      await activityService.logUserCreated(
        newUser.id,
        `${newUser.first_name} ${newUser.last_name}`,
        adminResult.rows[0].id
      )
    }
    
    return NextResponse.json({
      id: newUser.id,
      firstName: newUser.first_name,
      lastName: newUser.last_name,
      email: newUser.email,
      role: newUser.role,
      isActive: newUser.is_active,
      phone: newUser.phone,
      createdAt: newUser.created_at,
      avatar: `https://ui-avatars.com/api/?name=${newUser.first_name}+${newUser.last_name}&background=0D8ABC&color=fff`
    }, { status: 201 })

  } catch (error) {
    console.error('Erreur lors de la création de l utilisateur:', error)
    
    if (client) {
      try {
        await client.end()
      } catch (closeError) {
        console.error('Erreur fermeture connexion:', closeError)
      }
    }

    return NextResponse.json(
      { 
        error: 'Erreur lors de la création de l utilisateur', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}