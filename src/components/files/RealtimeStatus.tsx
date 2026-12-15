import { useRealtime } from "@/hooks/useRealtime";
import { Badge } from "@/components/ui";
import { Wifi, WifiOff } from "lucide-react";

export function RealtimeStatus({ table }: { table: string }) {
  const { connected, error, events } = useRealtime(table);
  return (
    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900">
      {connected ? <Wifi size={14} className="text-emerald-500" /> : <WifiOff size={14} className="text-amber-500" />}
      <span className="font-medium">{connected ? "Live" : "Reconnecting"}</span>
      <Badge tone={connected ? "success" : "warning"}>{connected ? "Subscribed" : "Offline"}</Badge>
      {error && <span className="text-red-500">{error}</span>}
      <span className="ml-auto text-slate-400">Events: {events.length}</span>
    </div>
  );
}
