import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase client factory.
 *
 * Phase 01: client is created lazily and gracefully handles missing env vars
 * so the app shell runs (and tests pass) before a Supabase project is wired up.
 * Real auth/data work lands in Phase 03+.
 *
 * SECURITY: only the anon/publishable key is ever used here. The
 * service_role key must NEVER appear in this codebase.
 */

let client: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
}

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!client) {
    client = createClient(
      import.meta.env.VITE_SUPABASE_URL as string,
      import.meta.env.VITE_SUPABASE_ANON_KEY as string,
    );
  }
  return client;
}

/** Test helper: reset the cached client between tests. */
export function __resetSupabaseClientForTests(): void {
  client = null;
}
