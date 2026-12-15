import { describe, expect, it } from "vitest";
import { getSupabaseClient, isSupabaseConfigured } from "./supabase";

describe("supabase service (Phase 01)", () => {
  it("reports unconfigured when env vars are absent", () => {
    // Test env has no VITE_SUPABASE_* vars, so the client must be null
    // rather than throwing — the app shell must run before Phase 03.
    expect(isSupabaseConfigured()).toBe(false);
    expect(getSupabaseClient()).toBeNull();
  });
});
