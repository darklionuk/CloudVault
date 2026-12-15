import { FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FolderItem } from "@/types";

export function FolderCard({
  folder,
  onClick,
  selected,
}: {
  folder: FolderItem;
  onClick?: () => void;
  selected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex flex-col gap-3 rounded-xl border bg-white p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-popover dark:bg-slate-900",
        selected
          ? "border-brand-500 ring-2 ring-brand-500/30"
          : "border-slate-200 dark:border-slate-800",
      )}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
        <FolderOpen size={22} aria-hidden />
      </span>
      <div>
        <p className="truncate text-sm font-semibold" title={folder.name}>
          {folder.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{folder.fileCount} files</p>
      </div>
    </button>
  );
}
