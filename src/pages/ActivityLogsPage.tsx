import { ArrowUpDown } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { previewActivity } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";

export function ActivityLogsPage() {
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Activity Logs" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Activity Logs</h1>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        {previewActivity.map((a) => (
          <div
            key={a.id}
            className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800 last:border-0"
          >
            <span className="text-xs font-medium text-slate-400">
              {new Date(a.createdAt).toLocaleDateString()}
            </span>
            <span className="text-sm font-medium">{a.actor}</span>
            <span className="text-sm text-slate-600 dark:text-slate-300">{a.action}</span>
            <span className="truncate text-xs text-slate-500 dark:text-slate-400">{a.target}</span>
          </div>
        ))}
      </div>
      <EmptyState
        title="Audit trail (Phase 10)"
        message="Full activity logs with filtering — coming in Phase 10."
        icon={<ArrowUpDown size={24} aria-hidden />}
      />
    </div>
  );
}
