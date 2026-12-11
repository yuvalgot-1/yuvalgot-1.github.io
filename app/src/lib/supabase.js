import { createClient } from '@supabase/supabase-js';

// Supabase is retiring the legacy JWT "anon" key in early 2027. The new
// publishable key (sb_publishable_...) is public by design, like the anon key.
// Prefer it when set and fall back to the anon key, so the switch is only a
// matter of adding the VITE_SUPABASE_PUBLISHABLE_KEY secret.
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(import.meta.env.VITE_SUPABASE_URL, supabaseKey);
