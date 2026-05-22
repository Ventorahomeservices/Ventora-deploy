import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey)

export function getSupabaseClient() {
  if (!isSupabaseConfigured) return null
  return createClientComponentClient()
}

export const USE_MOCK_DATA = !isSupabaseConfigured
