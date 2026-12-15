import { invoke } from "@tauri-apps/api/core";
import type { HealthStatus } from "@/types";

/**
 * Typed wrappers around Tauri IPC commands (Rust side: src-tauri/src/commands).
 * In a plain browser (vite dev without Tauri), calls reject with a clear error
 * so UI code can fall back gracefully.
 */

export async function getHealth(): Promise<HealthStatus> {
  return invoke<HealthStatus>("get_health");
}

export async function getAppVersion(): Promise<string> {
  return invoke<string>("get_app_version");
}
