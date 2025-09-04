'use client'

import { useEffect, useState } from 'react'

export default function TestDB() {
  const [profiles, setProfiles] = useState<any[]>([])
  const [courses, setCourses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function testConnection() {
      try {
        setLoading(true)
        
        // Test direct à PostgreSQL via API route
        const profilesResponse = await fetch('/api/test/profiles')
        const coursesResponse = await fetch('/api/test/courses')
        
        if (!profilesResponse.ok || !coursesResponse.ok) {
          throw new Error('Erreur de connexion à la base de données')
        }
        
        const profilesData = await profilesResponse.json()
        const coursesData = await coursesResponse.json()
        
        setProfiles(profilesData)
        setCourses(coursesData)
        setError(null)
      } catch (err) {
        console.error('Erreur de test DB:', err)
        setError(err instanceof Error ? err.message : 'Erreur inconnue')
      } finally {
        setLoading(false)
      }
    }

    testConnection()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500"></div>
          <p className="mt-4 text-lg">Test de connexion à la base de données...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center text-red-600">
          <h1 className="text-2xl font-bold mb-4">Erreur de connexion</h1>
          <p className="text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded"
          >
            Réessayer
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-emerald-600 mb-4">
            ✅ Connexion PostgreSQL Réussie !
          </h1>
          <p className="text-lg text-gray-600">
            La base de données ES BTP Moodle fonctionne correctement
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profils d'utilisateurs */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              👥 Utilisateurs ({profiles.length})
            </h2>
            <div className="space-y-4">
              {profiles.map((profile) => (
                <div key={profile.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {profile.first_name} {profile.last_name}
                      </h3>
                      <p className="text-gray-600">{profile.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      profile.role === 'admin' ? 'bg-red-100 text-red-800' :
                      profile.role === 'teacher' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {profile.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cours */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              📚 Cours ({courses.length})
            </h2>
            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <h3 className="font-semibold text-lg">{course.title}</h3>
                  <p className="text-gray-600 mb-2">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      course.level === 'beginner' ? 'bg-green-100 text-green-800' :
                      course.level === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {course.level}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      course.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {course.is_published ? 'Publié' : 'Brouillon'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Informations techniques */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">🔧 Informations Techniques</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">PostgreSQL 15</div>
              <p className="text-gray-600">Base de données</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">Port 54333</div>
              <p className="text-gray-600">Port personnalisé</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">5 Tables</div>
              <p className="text-gray-600">Schéma créé</p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a 
            href="/dashboard/student"
            className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Retour au Dashboard
          </a>
        </div>
      </div>
    </div>
  )
}