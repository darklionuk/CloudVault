import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Phase 04 — Secure Edge Function (admin-only privileged operations)
// Service role key is read from project secrets (env), NEVER from client/repo.
const supabaseAdmin = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
  { auth: { autoRefreshToken: false, persistSession: false } },
);

serve(async (req) => {
  // Verify JWT via Supabase Auth (edge verifies token automatically when called with Authorization header)
  const authHeader = req.headers.get("authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401, headers: { "Content-Type": "application/json" } });
  }

  const bearer = authHeader.replace("Bearer ", "");
  // Verify token and get user
  const { data: { user }, error } = await supabaseAdmin.auth.getUser(bearer);
  if (error || !user) {
    return new Response(JSON.stringify({ error: "Invalid session" }), { status: 401, headers: { "Content-Type": "application/json" } });
  }

  // Verify admin role via profiles (server-side, never trust frontend)
  const { data: profile, error: profErr } = await supabaseAdmin.from("profiles").select("role").eq("id", user.id).single();
  if (profErr || !profile || profile.role !== "admin") {
    return new Response(JSON.stringify({ error: "Admin access required" }), { status: 403, headers: { "Content-Type": "application/json" } });
  }

  try {
    const body = await req.json();
    const { action } = body;

    if (action === "delete_file" && body.file_id) {
      await supabaseAdmin.from("files").delete().eq("id", body.file_id);
      return new Response(JSON.stringify({ ok: true, action: "delete_file" }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    if (action === "update_folder" && body.folder_id) {
      await supabaseAdmin.from("folders").update({ name: body.name }).eq("id", body.folder_id);
      return new Response(JSON.stringify({ ok: true, action: "update_folder" }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    if (action === "promote_user" && body.user_id) {
      // Security: only existing admin can promote; DB CHECK prevents non-admin values
      await supabaseAdmin.from("profiles").update({ role: "admin" }).eq("id", body.user_id);
      return new Response(JSON.stringify({ ok: true, action: "promote_user" }), { status: 200, headers: { "Content-Type": "application/json" } });
    }

    return new Response(JSON.stringify({ error: "Unknown action" }), { status: 400, headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
});
