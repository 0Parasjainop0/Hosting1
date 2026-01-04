import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cwlyujrumovwnfteufoj.supabase.co'
const supabaseAnonKey = 'sb_publishable_KXqN6p3B2Z6NJm-wKcr9HA_ioXm02AR'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
