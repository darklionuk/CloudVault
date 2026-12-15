import { Cloud, CheckCircle2, AlertTriangle, Loader2, Database } from "lucide-react";
import { AppLayout } from "@/layouts/AppLayout";
import { Card } from "@/components/Card";
import { useHealth } from "@/hooks/useHealth";
import { isSupabaseConfigured } from "@/services/supabase";
import { APP_NAME, APP_TAGLINE, APP_VERSION } from "@/lib/constants";

/**
 * Phase 01 foundation screen.
 * Proves: React renders, Tailwind styles apply, Lucide icons load,
 * and (inside Tauri) Rust IPC responds via `get_health`.
 */
export function HomePage() {
  const { health, error, loading } = useHealth();
  const supabaseReady = isSupabaseConfigured();

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="text-center">
          <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg">
            <Cloud size={32} aria-hidden />
          </span>
          <h1 className="text-3xl font-bold tracking-tight">{APP_NAME}</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{APP_TAGLINE}</p>
          <p className="mt-2 text-xs text-slate-400">
            v{APP_VERSION} · Phase 01 — Project Foundation
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 size={16} className="text-brand-600" aria-hidden />
              Desktop shell
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Tauri 2 + React + TypeScript + Tailwind CSS + Lucide icons are wired up. Run{" "}
              <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">npm run tauri:dev</code>{" "}
              for the native window.
            </p>
          </Card>

          <Card>
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <Database size={16} className="text-brand-600" aria-hidden />
              Supabase
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {supabaseReady ? (
                "Supabase environment variables detected — client ready for Phase 03."
              ) : (
                <>
                  Not configured yet (expected in Phase 01). Copy{" "}
                  <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">.env.example</code>{" "}
                  to <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">.env.local</code>{" "}
                  when your project is created.
                </>
              )}
            </p>
          </Card>

          <Card className="md:col-span-2">
            <h2 className="mb-2 flex items-center gap-2 text-sm font-semibold">
              {loading ? (
                <Loader2 size={16} className="animate-spin text-brand-600" aria-hidden />
              ) : health?.ok ? (
                <CheckCircle2 size={16} className="text-emerald-600" aria-hidden />
              ) : (
                <AlertTriangle size={16} className="text-amber-600" aria-hidden />
              )}
              Rust backend (Tauri IPC)
            </h2>
            {loading && <p className="text-sm text-slate-500">Contacting Rust core…</p>}
            {health?.ok && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {health.message} · {new Date(health.timestamp).toLocaleTimeString()}
              </p>
            )}
            {error && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Running in a plain browser (no Tauri runtime) — IPC unavailable, which is expected
                outside{" "}
                <code className="rounded bg-slate-100 px-1 dark:bg-slate-800">tauri dev</code>.
                Error: {error}
              </p>
            )}
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
