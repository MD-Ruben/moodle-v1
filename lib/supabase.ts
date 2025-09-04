import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/supabase'

// Configuration Supabase locale
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://localhost:54322'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0'

// Client Supabase pour le côté client
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
})

// Client Supabase pour les opérations côté serveur (avec service_role)
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU',
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)

// Types pour l'authentification
export type Profile = Database['public']['Tables']['profiles']['Row']
export type UserRole = 'admin' | 'teacher' | 'student'

// Fonctions utilitaires d'authentification
export const auth = {
  // Obtenir l'utilisateur actuel
  getCurrentUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  // Obtenir le profil complet de l'utilisateur
  getCurrentProfile: async () => {
    const user = await auth.getCurrentUser()
    if (!user) return null

    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (error) throw error
    return profile
  },

  // Vérifier si l'utilisateur a un rôle spécifique
  hasRole: async (role: UserRole): Promise<boolean> => {
    const profile = await auth.getCurrentProfile()
    return profile?.role === role
  },

  // Se connecter
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })
    if (error) throw error
    return data
  },

  // S'inscrire
  signUp: async (email: string, password: string, userData: {
    first_name: string
    last_name: string
    role?: UserRole
    phone?: string
    birth_date?: string
    domain?: string
  }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData
      }
    })
    if (error) throw error
    return data
  },

  // Se déconnecter
  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  // Réinitialiser le mot de passe
  resetPassword: async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    })
    if (error) throw error
  }
}

// Fonctions de base de données utilitaires
export const db = {
  // Obtenir tous les cours d'un étudiant
  getStudentCourses: async (studentId: string) => {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        categories(*),
        profiles:instructor_id(*),
        course_enrollments!inner(*)
      `)
      .eq('course_enrollments.student_id', studentId)
      .eq('course_enrollments.status', 'active')

    if (error) throw error
    return data
  },

  // Obtenir tous les cours d'un instructeur
  getInstructorCourses: async (instructorId: string) => {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        categories(*),
        course_enrollments(count)
      `)
      .eq('instructor_id', instructorId)

    if (error) throw error
    return data
  },

  // S'inscrire à un cours
  enrollInCourse: async (courseId: string, studentId: string) => {
    const { data, error } = await supabase
      .from('course_enrollments')
      .insert({
        course_id: courseId,
        student_id: studentId,
        status: 'active'
      })
      .select()

    if (error) throw error
    return data
  },

  // Mettre à jour la progression d'un cours
  updateCourseProgress: async (enrollmentId: string, moduleId: string, timeSpent: number = 0) => {
    const { data, error } = await supabase
      .from('course_progress')
      .upsert({
        enrollment_id: enrollmentId,
        module_id: moduleId,
        completed_at: new Date().toISOString(),
        time_spent_minutes: timeSpent
      })
      .select()

    if (error) throw error
    return data
  }
}

// Subscriptions en temps réel
export const realtime = {
  // S'abonner aux changements de profil
  subscribeToProfile: (userId: string, callback: (profile: Profile) => void) => {
    return supabase
      .channel(`profile:${userId}`)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'profiles',
        filter: `id=eq.${userId}`
      }, (payload) => {
        callback(payload.new as Profile)
      })
      .subscribe()
  },

  // S'abonner aux messages d'une conversation
  subscribeToMessages: (conversationId: string, callback: (message: any) => void) => {
    return supabase
      .channel(`messages:${conversationId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`
      }, (payload) => {
        callback(payload.new)
      })
      .subscribe()
  }
}

export default supabase