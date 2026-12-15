import type { User } from "@supabase/supabase-js";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/services/supabase";
import { useToast } from "@/hooks/useToast";
import type { Profile } from "@/types/supabase";

export interface AuthState {
  user: User | null;
  profile: Profile | null;
  session: {
    access_token: string;
    refresh_token: string;
    expires_in: number;
    expires_at?: number;
  } | null;
  loading: boolean;
  error: string | null;
  isAdmin: boolean;
}

export function useAuth() {
  const { push } = useToast();
  const [state, setState] = useState<AuthState>({
    user: null,
    profile: null,
    session: null,
    loading: true,
    error: null,
    isAdmin: false,
  });

  // Load current session (real GoTrue) + profile (RLS-enforced)
  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error || !data.session) {
        setState((s) => ({ ...s, loading: false, user: null }));
        return;
      }
      setState((s) => ({
        ...s,
        session: {
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
          expires_in: data.session.expires_in,
          expires_at: data.session.expires_at,
        },
        user: data.session.user,
        loading: false,
      }));
      // Load profile via RLS (only own profile unless admin)
      supabase
        .from("profiles")
        .select("*")
        .eq("id", data.session.user.id)
        .maybeSingle()
        .then(({ data: prof, error: e }) => {
          if (e) {
            /* RLS can deny; leave profile null */
          }
          setState((s) => ({
            ...s,
            profile: prof ?? null,
            isAdmin: !!(prof && (prof as {role?: string}).role === "admin"),
          }));
        });
    });
    // Listen to auth state changes
    const { data: subscriber } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" || !session) {
        setState({
          user: null,
          profile: null,
          session: null,
          loading: false,
          error: null,
          isAdmin: false,
        });
      }
    });
    return () => subscriber.subscription.unsubscribe();
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      setState((s) => ({ ...s, loading: true, error: null }));
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setState((s) => ({ ...s, loading: false, error: error.message }));
        push("warning", "Login failed", error.message);
        return false;
      }
      setState((s) => ({
        ...s,
        loading: false,
        user: data.user,
        session: data.session
          ? {
              access_token: data.session.access_token,
              refresh_token: data.session.refresh_token,
              expires_in: data.session.expires_in,
              expires_at: data.session.expires_at,
            }
          : null,
      }));
      push("success", "Signed in", data.user?.email ?? "");
      // Load profile after successful sign-in
      if (data.user) {
        const { data: prof } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .maybeSingle();
        setState((s) => ({
          ...s,
          profile: prof ?? null,
          isAdmin: !!(prof && (prof as {role?: string}).role === "admin"),
        }));
      }
      return true;
    },
    [push],
  );

  const signUp = useCallback(
    async (email: string, password: string, fullName?: string) => {
      setState((s) => ({ ...s, loading: true, error: null }));
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) {
        setState((s) => ({ ...s, loading: false, error: error.message }));
        push("warning", "Sign-up failed", error.message);
        return false;
      }
      // Enforce NON-ADMIN by default (DB CHECK + RLS)
      setState((s) => ({
        ...s,
        loading: false,
        user: data.user,
        session: data.session
          ? {
              access_token: data.session.access_token,
              refresh_token: data.session.refresh_token,
              expires_in: data.session.expires_in,
              expires_at: data.session.expires_at,
            }
          : null,
      }));
      push("success", "Account created", "Confirm email to activate.");
      return true;
    },
    [push],
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setState({
      user: null,
      profile: null,
      session: null,
      loading: false,
      error: null,
      isAdmin: false,
    });
    push("info", "Signed out");
  }, [push]);

  // Password recovery (real GoTrue endpoint)
  const resetPassword = useCallback(
    async (email: string) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/settings`,
      });
      if (error) {
        push("warning", "Reset failed", error.message);
        return false;
      }
      push("success", "Reset email sent", "Check your inbox.");
      return true;
    },
    [push],
  );

  // Admin promotion is EXPLICITLY BLOCKED at DB level (CHECK + RLS).
  // No endpoint below allows self-assigning admin.
  const updateProfile = useCallback(
    async (updates: Partial<Profile>) => {
      if (!state.user) return false;
      // Prevent self-elevating to admin via update (security layer)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (updates.role && updates.role === "admin" && (state.profile as any)?.role !== "admin") {
        push("danger", "Not allowed", "Only existing admins can assign admin.");
        return false;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error } = await (supabase.from("profiles") as any).update(updates).eq("id", state.user.id);
      if (error) {
        push("warning", "Update failed", error.message);
        return false;
      }
      setState((s) => ({
        ...s,
        profile: s.profile ? { ...s.profile, ...(updates as Partial<Profile>) } : null,
      }));
      return true;
    },
    [state.user, state.profile, push],
  );

  return { ...state, signIn, signUp, signOut, resetPassword, updateProfile };
}
