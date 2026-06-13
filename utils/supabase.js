/**
 * Supabase client initializer.
 *
 * Uses NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY
 * from your .env.local file.
 *
 * Usage:
 *   import { createClient, ping } from "../utils/supabase";
 *   const supabase = createClient();
 *   const healthy = await ping(supabase);
 */

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase env variables missing. " +
        "Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}

/**
 * Simple health check — verifies the client can reach the Supabase API
 * without assuming any specific tables exist.
 */
export async function ping(supabase) {
  // A lightweight auth-session call works on any project.
  const { error } = await supabase.auth.getSession();
  return { ok: !error, error };
}
