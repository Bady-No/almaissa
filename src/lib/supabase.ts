import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://bsvmaogcqalswrajvyfi.supabase.co';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJzdm1hb2djcWFsc3dyYWp2eWZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2MzY0MjEsImV4cCI6MjA5MzIxMjQyMX0.NFPjlJmNMaQyJ9p9n-pmhQltzHEL_NxEwRzzv9ZHqMo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
