import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/supabase";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase env missing — using placeholder (Phase 01 / Phase 03 bridge).");
}

export const supabase = createClient<Database>(
  supabaseUrl ?? "https://ngqjituxtkkgtdyerkws.supabase.co",
  supabaseAnonKey ?? "sb_publishable_snDdEIf7GkmYMjZVtYvVpQ_vEIiT-fu",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);

/** Connection health (real DB check — not mock). */
export async function checkConnection(): Promise<{ ok: boolean; message: string }> {
  try {
    const { error } = await supabase.from("profiles").select("id").limit(1);
    if (error) throw error;
    return { ok: true, message: "Supabase connection active (Phase 03)" };
  } catch (e) {
    return { ok: false, message: (e as Error).message };
  }
}

export function isSupabaseConfigured(): boolean {
  return !!(supabaseUrl && supabaseAnonKey);
}
