/**
 * Shared application types.
 * Domain-specific types (File, Folder, Review, …) are added in later phases.
 */

export type UserRole = "admin" | "user";

export interface AppInfo {
  name: string;
  version: string;
  tagline: string;
}

export interface HealthStatus {
  ok: boolean;
  message: string;
  timestamp: string;
}
