
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://yymzfgfeqvnxdeyhqeln.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_W4GXTGWiu9bzWMbgWgYmUw_wlUII8tg";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);