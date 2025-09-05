import { Pool } from 'pg'

// Configuration de la base de données PostgreSQL
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'moodle_klassci',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

// Test de la connexion au démarrage
pool.on('connect', () => {
  console.log('✅ Connexion à la base de données PostgreSQL établie')
})

pool.on('error', (err) => {
  console.error('❌ Erreur inattendue sur le client PostgreSQL:', err)
})

export { pool }