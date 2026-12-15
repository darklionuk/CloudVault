import { LayoutDashboard, FolderOpen, Clock, Star, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: typeof LayoutDashboard;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div
        className={cn(
          "mb-3 flex h-10 w-10 items-center justify-center rounded-lg text-white",
          accent,
        )}
      >
        <Icon size={20} aria-hidden />
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

export function StatsGrid({
  stats,
}: {
  stats: {
    totalFiles: number;
    totalFolders: number;
    storageUsedBytes: number;
    storageTotalBytes: number;
    activeUsers: number;
    pendingReviews: number;
  };
}) {
  const usedGB = (stats.storageUsedBytes / 1024 / 1024 / 1024).toFixed(1);
  const totalGB = (stats.storageTotalBytes / 1024 / 1024 / 1024).toFixed(0);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        icon={FolderOpen}
        label="Total Files"
        value={String(stats.totalFiles)}
        accent="bg-brand-600"
      />
      <StatCard
        icon={LayoutDashboard}
        label="Folders"
        value={String(stats.totalFolders)}
        accent="bg-amber-500"
      />
      <StatCard
        icon={BarChart3}
        label="Storage"
        value={`${usedGB} / ${totalGB} GB`}
        accent="bg-emerald-500"
      />
      <StatCard
        icon={Clock}
        label="Active Users"
        value={String(stats.activeUsers)}
        accent="bg-violet-500"
      />
      <StatCard
        icon={Star}
        label="Pending Reviews"
        value={String(stats.pendingReviews)}
        accent="bg-rose-500"
      />
    </div>
  );
}
