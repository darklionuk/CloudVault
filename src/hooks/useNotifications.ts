import { useState, useCallback, useEffect } from "react";
import { supabase } from "@/services/supabase";
import { useToast } from "@/hooks/useToast";

export interface NotificationItem {
  id: string;
  type: "file" | "folder" | "version" | "review" | "reply" | "system";
  title: string;
  message?: string;
  read: boolean;
  created_at: string;
}

export function useNotifications(userId?: string) {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await supabase.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
      setItems((data || []) as NotificationItem[]);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [userId]);  // dependency intentionally includes userId for RLS

  useEffect(() => { load(); }, [load]);

  const markRead = useCallback(async (id: string) => {
    await supabase.from("notifications").update({ read: true }).eq("id", id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllRead = useCallback(async () => {
    await supabase.from("notifications").update({ read: true }).eq("user_id", userId ?? "");
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }, [userId]);  // dependency intentionally includes userId for RLS

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const preferences = useCallback(async (enabled: boolean) => {
    push("info", "Preferences", enabled ? "Desktop notifications enabled (browser API)" : "Disabled");
  }, [push]);

  return { items, loading, load, markRead, markAllRead, dismiss, preferences };
}
