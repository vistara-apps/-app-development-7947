import { createClient } from '@supabase/supabase-js'

// Demo configuration - replace with your actual Supabase URL and key
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

export const supabase = createClient(supabaseUrl, supabaseKey)