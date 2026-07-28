import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ptegmlbxapebxwcqoliw.supabase.co"
const supabaseAnonKey = "sb_publishable_sXIhBgjiRMBuq_P3tz4_XA_wsWGCpD4"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)