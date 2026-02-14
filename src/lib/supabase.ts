import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://vrqbinxskeqdluwjfgnp.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjgyNmRiMDBmLWRhN2MtNGJlNC1hZDVkLTkwOTQ1YThjY2I5YiJ9.eyJwcm9qZWN0SWQiOiJ2cnFiaW54c2tlcWRsdXdqZmducCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcxMDgwMTg4LCJleHAiOjIwODY0NDAxODgsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.Jq2ja198HZJFGujuSjZoG0m7pbXTkd-6xQ3DrhjMI9o';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };