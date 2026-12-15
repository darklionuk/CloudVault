import { ArrowUpDown, Check, Trash2, MessageSquare } from "lucide-react";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { StorageChart } from "@/components/dashboard/StorageChart";
import { previewStats, previewStorage, previewActivity } from "@/services/previewData";
import { formatDate } from "@/lib/format";

const LEVEL_STYLES: Record<string, string> = {
  info: "text-brand-600 dark:text-brand-400",
  warning: "text-amber-600 dark:text-amber-400",
  danger: "text-red-600 dark:text-red-400",
};

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Overview for{" "}
          <span className="font-medium text-slate-700 dark:text-slate-300">A. Perera</span> (Admin)
          — Phase 02 preview.
        </p>
      </div>

      <StatsGrid stats={previewStats} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StorageChart
            slices={previewStorage.slices}
            used={previewStorage.usedBytes}
            total={previewStorage.totalBytes}
          />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 text-sm font-semibold">Recent activity</h3>
          <div className="space-y-3">
            {previewActivity.map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <span className={LEVEL_STYLES[a.level]} aria-hidden>
                  {a.level === "danger" ? (
                    <Trash2 size={16} />
                  ) : a.level === "warning" ? (
                    <ArrowUpDown size={16} />
                  ) : (
                    <Check size={16} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {a.action} —{" "}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      {a.target}
                    </span>
                  </p>
                  <p className="text-xs text-slate-400">
                    {a.actor} · {formatDate(a.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preview banner for Phase 02 */}
      <div className="flex items-center gap-3 rounded-xl border border-dashed border-brand-300 bg-brand-50 px-4 py-3 dark:border-brand-800 dark:bg-brand-950/30">
        <MessageSquare size={18} className="text-brand-600 dark:text-brand-400" aria-hidden />
        <div className="text-sm">
          <span className="font-semibold text-brand-700 dark:text-brand-300">
            Phase 02 UI preview
          </span>
          <span className="text-brand-700/80 dark:text-brand-400/80">
            {" "}
            — navigation, sidebar, themes, grid/list views, context menus, and modals are live. All
            data is temporary preview only.
          </span>
        </div>
      </div>
    </div>
  );
}
