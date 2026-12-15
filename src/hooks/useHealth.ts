import { useEffect, useState } from "react";
import { getHealth } from "@/services/tauri";
import type { HealthStatus } from "@/types";

export interface UseHealthResult {
  health: HealthStatus | null;
  error: string | null;
  loading: boolean;
}

/**
 * Polls the Rust `get_health` command once on mount.
 * Used by the Phase 01 foundation screen to prove frontend ↔ Rust IPC works.
 */
export function useHealth(): UseHealthResult {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getHealth()
      .then((h) => {
        if (!cancelled) setHealth(h);
      })
      .catch((e: unknown) => {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { health, error, loading };
}
