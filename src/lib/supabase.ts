import { createClient } from '@supabase/supabase-js';

const supabaseurl = import.meta.env.VITE_SUPABASE_URL;
const supabasekey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseurl || !supabasekey) {
  throw new Error('Credenciales no validas');
}

export const supabase = createClient(supabaseurl, supabasekey);
