export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page de Test</h1>
        <p className="text-gray-600">Cette page fonctionne correctement !</p>
        <div className="mt-8 space-x-4">
          <a 
            href="/auth/login" 
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Aller à la connexion
          </a>
          <a 
            href="/auth/register" 
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
          >
            Aller à l'inscription
          </a>
          <a 
            href="/auth/reset-password" 
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
          >
            Réinitialiser mot de passe
          </a>
        </div>
      </div>
    </div>
  )
}