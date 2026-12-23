import { createClient } from '@supabase/supabase-js';

const supabaseurl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabasekey = import.meta.env.PUBLIC_SUPABASE_KEY;

if (!supabaseurl || !supabasekey) {
  throw new Error('Credenciales no validas');
}

export const supabase = createClient(supabaseurl, supabasekey, {
  auth: {
    flowType: 'pkce',
    detectSessionInUrl: true,
  },
});
