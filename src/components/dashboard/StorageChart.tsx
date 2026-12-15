import { cn } from "@/lib/utils";
import type { StorageSlice } from "@/types";

export function StorageChart({
  slices,
  used,
  total,
}: {
  slices: StorageSlice[];
  used: number;
  total: number;
}) {
  const pctUsed = total > 0 ? Math.min(100, (used / total) * 100) : 0;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Storage usage</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {pctUsed.toFixed(1)}% of {Math.round(total / 1024 ** 3)} GB
        </span>
      </div>
      <div className="mb-4 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-brand-500"
          style={{ width: `${pctUsed}%` }}
          role="progressbar"
          aria-valuenow={Math.round(pctUsed)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Storage used percentage"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-1.5 text-xs">
            <span className={cn("h-2.5 w-2.5 rounded-full", s.color)} aria-hidden />
            <span className="text-slate-600 dark:text-slate-300">{s.label}</span>
            <span className="text-slate-400">
              ({Math.round((s.bytes / 1024 ** 3) * 10) / 10} GB)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
