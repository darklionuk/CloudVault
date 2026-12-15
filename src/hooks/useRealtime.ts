import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/services/supabase";

export interface RealtimeEvent {
  eventType: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  record: Record<string, unknown>;
  oldRecord?: Record<string, unknown>;
  timestamp: string;
}

export function useRealtime(table: string, filter?: string) {
  const [events, setEvents] = useState<RealtimeEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!table) return;
    const channel = supabase
      .channel(`public:${table}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table, filter: filter ? filter : undefined },
        (payload) => {
          setEvents((prev) => [
            ...prev.slice(-20),
            {
              eventType: payload.eventType as RealtimeEvent["eventType"],
              table,
              record: payload.new ?? {},
              oldRecord: payload.old ?? undefined,
              timestamp: new Date().toISOString(),
            },
          ]);
        },
      )
      .subscribe((status) => {
        setConnected(status === "SUBSCRIBED");
        if (status === "CLOSED" || status === "CHANNEL_ERROR") {
          setError("Realtime channel error — reconnecting…");
        }
      });

    // Reconnect on failure: simple retry with delay
    const reconnectTimer = setInterval(() => {
      if (!connected) {
        channel.subscribe();
      }
    }, 5000);

    return () => {
      clearInterval(reconnectTimer);
      supabase.removeChannel(channel);
    };
  }, [table, filter, connected]);

  const clear = useCallback(() => setEvents([]), []);

  return { events, connected, error, clear };
}
