
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://isjlffnfavvxkhspiwyf.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlzamxmZm5mYXZ2eGtoc3Bpd3lmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjcyMTEzOTEsImV4cCI6MjA4Mjc4NzM5MX0.6jx1kviPU7sKYJfNIMBWXku9CcGTpXlb30Z3dgIHiDs';
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;