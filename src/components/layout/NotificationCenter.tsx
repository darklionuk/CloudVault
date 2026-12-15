import { Bell, CheckCircle2, Settings2 } from "lucide-react";
import { Badge } from "@/components/ui";
import { useNotifications } from "@/hooks/useNotifications";
import { useState } from "react";

export function NotificationCenter({ userId }: { userId?: string }) {
  const { items, loading, markRead, markAllRead, dismiss } = useNotifications(userId);
  const unread = items.filter((n) => !n.read).length;
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Notifications"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 relative"
      >
        <Bell size={17} aria-hidden />
        {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" aria-label={`${unread} unread`} />}
      </button>
      {open && (
        <div className="absolute right-0 top-10 z-[90] w-80 rounded-xl border border-slate-200 bg-white shadow-popover dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <h3 className="text-sm font-semibold">Notifications</h3>
            <div className="flex gap-2">
              {unread > 0 && <button onClick={markAllRead} className="text-xs text-brand-600 hover:underline">Mark all read</button>}
              <button onClick={() => setOpen(false)} aria-label="Close" className="text-xs text-slate-400 hover:text-slate-600">Close</button>
            </div>
          </div>
          <div className="max-h-72 overflow-y-auto p-2 space-y-1">
            {loading ? <p className="text-xs text-slate-400 px-2">Loading…</p> : items.length === 0 ? <p className="text-xs text-slate-400 px-2">No notifications.</p> : items.map((n) => (
              <button
                key={n.id}
                onClick={() => { markRead(n.id); setOpen(false); }}
                className="w-full text-left rounded-lg px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <div className="flex items-center gap-2">
                  <Badge tone={n.read ? "default" : "brand"}>{n.type}</Badge>
                  <span className="truncate text-sm font-medium">{n.title}</span>
                </div>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{n.message}</p>
                <p className="text-[10px] text-slate-400">{new Date(n.created_at).toLocaleString()}</p>
              </button>
            ))}
          </div>
          <div className="border-t border-slate-200 px-4 py-2 dark:border-slate-800">
            <button onClick={() => { preferences(true); setOpen(false); }} className="text-xs text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-300 flex items-center gap-1"><Settings2 size={12} /> Preferences</button>
          </div>
        </div>
      )}
    </div>
  );
}
