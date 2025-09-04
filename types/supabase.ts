// Types générés automatiquement pour Supabase
// Basés sur le schéma défini dans SUPABASE_ARCHITECTURE_GUIDE.md

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          role: 'admin' | 'teacher' | 'student'
          first_name: string
          last_name: string
          email: string
          phone: string | null
          birth_date: string | null
          domain: string | null
          avatar_url: string | null
          bio: string | null
          is_active: boolean
          last_login: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          role?: 'admin' | 'teacher' | 'student'
          first_name: string
          last_name: string
          email: string
          phone?: string | null
          birth_date?: string | null
          domain?: string | null
          avatar_url?: string | null
          bio?: string | null
          is_active?: boolean
          last_login?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          role?: 'admin' | 'teacher' | 'student'
          first_name?: string
          last_name?: string
          email?: string
          phone?: string | null
          birth_date?: string | null
          domain?: string | null
          avatar_url?: string | null
          bio?: string | null
          is_active?: boolean
          last_login?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          color: string
          icon: string | null
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          color?: string
          icon?: string | null
          is_active?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          color?: string
          icon?: string | null
          is_active?: boolean
          created_at?: string
        }
      }
      courses: {
        Row: {
          id: string
          title: string
          description: string | null
          short_description: string | null
          category_id: string | null
          instructor_id: string | null
          thumbnail_url: string | null
          banner_url: string | null
          duration_hours: number
          level: 'beginner' | 'intermediate' | 'advanced'
          price: number
          is_free: boolean
          is_published: boolean
          is_featured: boolean
          max_students: number | null
          prerequisites: string[] | null
          learning_objectives: string[] | null
          tags: string[] | null
          meta_data: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          short_description?: string | null
          category_id?: string | null
          instructor_id?: string | null
          thumbnail_url?: string | null
          banner_url?: string | null
          duration_hours?: number
          level?: 'beginner' | 'intermediate' | 'advanced'
          price?: number
          is_free?: boolean
          is_published?: boolean
          is_featured?: boolean
          max_students?: number | null
          prerequisites?: string[] | null
          learning_objectives?: string[] | null
          tags?: string[] | null
          meta_data?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          short_description?: string | null
          category_id?: string | null
          instructor_id?: string | null
          thumbnail_url?: string | null
          banner_url?: string | null
          duration_hours?: number
          level?: 'beginner' | 'intermediate' | 'advanced'
          price?: number
          is_free?: boolean
          is_published?: boolean
          is_featured?: boolean
          max_students?: number | null
          prerequisites?: string[] | null
          learning_objectives?: string[] | null
          tags?: string[] | null
          meta_data?: Json
          created_at?: string
          updated_at?: string
        }
      }
      course_enrollments: {
        Row: {
          id: string
          course_id: string
          student_id: string
          enrolled_at: string
          progress: number
          completed_at: string | null
          last_accessed: string
          total_time_spent: number
          certificate_issued: boolean
          certificate_url: string | null
          status: 'active' | 'completed' | 'dropped' | 'suspended'
        }
        Insert: {
          id?: string
          course_id: string
          student_id: string
          enrolled_at?: string
          progress?: number
          completed_at?: string | null
          last_accessed?: string
          total_time_spent?: number
          certificate_issued?: boolean
          certificate_url?: string | null
          status?: 'active' | 'completed' | 'dropped' | 'suspended'
        }
        Update: {
          id?: string
          course_id?: string
          student_id?: string
          enrolled_at?: string
          progress?: number
          completed_at?: string | null
          last_accessed?: string
          total_time_spent?: number
          certificate_issued?: boolean
          certificate_url?: string | null
          status?: 'active' | 'completed' | 'dropped' | 'suspended'
        }
      }
      course_modules: {
        Row: {
          id: string
          course_id: string
          title: string
          description: string | null
          content: string | null
          video_url: string | null
          duration_minutes: number
          order_index: number
          is_published: boolean
          resources: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          course_id: string
          title: string
          description?: string | null
          content?: string | null
          video_url?: string | null
          duration_minutes?: number
          order_index: number
          is_published?: boolean
          resources?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          title?: string
          description?: string | null
          content?: string | null
          video_url?: string | null
          duration_minutes?: number
          order_index?: number
          is_published?: boolean
          resources?: Json
          created_at?: string
          updated_at?: string
        }
      }
      assignments: {
        Row: {
          id: string
          course_id: string
          module_id: string | null
          title: string
          description: string | null
          instructions: string | null
          due_date: string | null
          max_points: number
          assignment_type: 'individual' | 'group' | 'presentation' | 'project'
          submission_types: string[]
          allowed_file_types: string[]
          max_file_size_mb: number
          allow_late_submissions: boolean
          late_penalty_percent: number
          is_published: boolean
          rubric: Json
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          course_id: string
          module_id?: string | null
          title: string
          description?: string | null
          instructions?: string | null
          due_date?: string | null
          max_points?: number
          assignment_type?: 'individual' | 'group' | 'presentation' | 'project'
          submission_types?: string[]
          allowed_file_types?: string[]
          max_file_size_mb?: number
          allow_late_submissions?: boolean
          late_penalty_percent?: number
          is_published?: boolean
          rubric?: Json
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          module_id?: string | null
          title?: string
          description?: string | null
          instructions?: string | null
          due_date?: string | null
          max_points?: number
          assignment_type?: 'individual' | 'group' | 'presentation' | 'project'
          submission_types?: string[]
          allowed_file_types?: string[]
          max_file_size_mb?: number
          allow_late_submissions?: boolean
          late_penalty_percent?: number
          is_published?: boolean
          rubric?: Json
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          conversation_id: string
          sender_id: string | null
          content: string
          message_type: 'text' | 'file' | 'image' | 'video' | 'link' | 'system'
          attachment_urls: string[]
          is_system_message: boolean
          reply_to_message_id: string | null
          is_deleted: boolean
          sent_at: string
        }
        Insert: {
          id?: string
          conversation_id: string
          sender_id?: string | null
          content: string
          message_type?: 'text' | 'file' | 'image' | 'video' | 'link' | 'system'
          attachment_urls?: string[]
          is_system_message?: boolean
          reply_to_message_id?: string | null
          is_deleted?: boolean
          sent_at?: string
        }
        Update: {
          id?: string
          conversation_id?: string
          sender_id?: string | null
          content?: string
          message_type?: 'text' | 'file' | 'image' | 'video' | 'link' | 'system'
          attachment_urls?: string[]
          is_system_message?: boolean
          reply_to_message_id?: string | null
          is_deleted?: boolean
          sent_at?: string
        }
      }
      video_sessions: {
        Row: {
          id: string
          title: string
          description: string | null
          course_id: string | null
          instructor_id: string | null
          scheduled_at: string
          duration_minutes: number
          timezone: string
          platform: 'zoom' | 'teams' | 'meet' | 'webex' | 'native'
          meeting_url: string | null
          meeting_id: string | null
          passcode: string | null
          status: 'scheduled' | 'live' | 'ended' | 'cancelled' | 'postponed'
          max_participants: number | null
          is_recorded: boolean
          recording_url: string | null
          recording_duration_minutes: number | null
          agenda: string | null
          prerequisites: string[] | null
          materials: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          course_id?: string | null
          instructor_id?: string | null
          scheduled_at: string
          duration_minutes?: number
          timezone?: string
          platform?: 'zoom' | 'teams' | 'meet' | 'webex' | 'native'
          meeting_url?: string | null
          meeting_id?: string | null
          passcode?: string | null
          status?: 'scheduled' | 'live' | 'ended' | 'cancelled' | 'postponed'
          max_participants?: number | null
          is_recorded?: boolean
          recording_url?: string | null
          recording_duration_minutes?: number | null
          agenda?: string | null
          prerequisites?: string[] | null
          materials?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          course_id?: string | null
          instructor_id?: string | null
          scheduled_at?: string
          duration_minutes?: number
          timezone?: string
          platform?: 'zoom' | 'teams' | 'meet' | 'webex' | 'native'
          meeting_url?: string | null
          meeting_id?: string | null
          passcode?: string | null
          status?: 'scheduled' | 'live' | 'ended' | 'cancelled' | 'postponed'
          max_participants?: number | null
          is_recorded?: boolean
          recording_url?: string | null
          recording_duration_minutes?: number | null
          agenda?: string | null
          prerequisites?: string[] | null
          materials?: Json
          created_at?: string
          updated_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          content: string | null
          notification_type: 'course_enrollment' | 'assignment_due' | 'grade_received' | 'forum_reply' | 'message_received' | 'session_reminder' | 'announcement' | 'system'
          priority: 'low' | 'normal' | 'high' | 'urgent'
          is_read: boolean
          action_url: string | null
          action_text: string | null
          related_id: string | null
          expires_at: string | null
          sent_via: string[]
          email_sent_at: string | null
          push_sent_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          content?: string | null
          notification_type: 'course_enrollment' | 'assignment_due' | 'grade_received' | 'forum_reply' | 'message_received' | 'session_reminder' | 'announcement' | 'system'
          priority?: 'low' | 'normal' | 'high' | 'urgent'
          is_read?: boolean
          action_url?: string | null
          action_text?: string | null
          related_id?: string | null
          expires_at?: string | null
          sent_via?: string[]
          email_sent_at?: string | null
          push_sent_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          content?: string | null
          notification_type?: 'course_enrollment' | 'assignment_due' | 'grade_received' | 'forum_reply' | 'message_received' | 'session_reminder' | 'announcement' | 'system'
          priority?: 'low' | 'normal' | 'high' | 'urgent'
          is_read?: boolean
          action_url?: string | null
          action_text?: string | null
          related_id?: string | null
          expires_at?: string | null
          sent_via?: string[]
          email_sent_at?: string | null
          push_sent_at?: string | null
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      user_role: 'admin' | 'teacher' | 'student'
      course_level: 'beginner' | 'intermediate' | 'advanced'
      enrollment_status: 'active' | 'completed' | 'dropped' | 'suspended'
      assignment_type: 'individual' | 'group' | 'presentation' | 'project'
      submission_status: 'draft' | 'submitted' | 'graded' | 'returned' | 'missing'
      question_type: 'multiple_choice' | 'single_choice' | 'true_false' | 'open_text' | 'number'
      video_platform: 'zoom' | 'teams' | 'meet' | 'webex' | 'native'
      session_status: 'scheduled' | 'live' | 'ended' | 'cancelled' | 'postponed'
      message_type: 'text' | 'file' | 'image' | 'video' | 'link' | 'system'
      notification_type: 'course_enrollment' | 'assignment_due' | 'grade_received' | 'forum_reply' | 'message_received' | 'session_reminder' | 'announcement' | 'system'
      notification_priority: 'low' | 'normal' | 'high' | 'urgent'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Types utilitaires
export type UserRole = Database['public']['Enums']['user_role']
export type CourseLevel = Database['public']['Enums']['course_level']
export type EnrollmentStatus = Database['public']['Enums']['enrollment_status']
export type AssignmentType = Database['public']['Enums']['assignment_type']
export type VideoPlatform = Database['public']['Enums']['video_platform']
export type SessionStatus = Database['public']['Enums']['session_status']
export type MessageType = Database['public']['Enums']['message_type']
export type NotificationType = Database['public']['Enums']['notification_type']