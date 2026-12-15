import { Clock, Download, RotateCcw } from "lucide-react";
import { Badge, RatingStars } from "@/components/ui";
import type { VersionItem } from "@/types/realtime";
import { formatDate } from "@/lib/format";

export function VersionRow({
  version,
  isLatest,
  onRestore,
}: {
  version: VersionItem;
  isLatest?: boolean;
  onRestore?: (v: VersionItem) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-900">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 text-xs font-bold dark:bg-brand-900/30 dark:text-brand-400">
        v{version.version_number}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{isLatest ? "Current" : `Version ${version.version_number}`}</span>
          {isLatest && <Badge tone="brand">Latest</Badge>}
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          By {version.created_by} · {formatDate(version.created_at)}
        </p>
        {version.comment && <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">"{version.comment}"</p>}
      </div>
      <div className="flex gap-1">
        <button onClick={() => onRestore?.(version)} aria-label={`Restore version ${version.version_number}`} title="Restore" className="rounded-lg p-1.5 text-slate-500 hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-950/30 dark:hover:text-brand-400">
          <RotateCcw size={16} aria-hidden />
        </button>
      </div>
    </div>
  );
}
