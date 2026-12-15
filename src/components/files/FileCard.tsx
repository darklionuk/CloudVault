import { Star } from "lucide-react";
import type { FileItem } from "@/types";
import { formatBytes, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { FileIcon } from "./FileIcon";
import { RatingStars } from "@/components/ui";

export function FileCard({
  file,
  selected,
  onSelect,
  onOpen,
  onContextMenu,
}: {
  file: FileItem;
  selected?: boolean;
  onSelect?: (file: FileItem) => void;
  onOpen?: (file: FileItem) => void;
  onContextMenu?: (e: React.MouseEvent, file: FileItem) => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={file.name}
      onClick={() => onSelect?.(file)}
      onDoubleClick={() => onOpen?.(file)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen?.(file);
      }}
      onContextMenu={(e) => onContextMenu?.(e, file)}
      className={cn(
        "group cursor-pointer rounded-xl border bg-white p-4 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-popover dark:bg-slate-900",
        selected
          ? "border-brand-500 ring-2 ring-brand-500/30"
          : "border-slate-200 dark:border-slate-800",
      )}
    >
      <div className="mb-3 flex items-start justify-between">
        <FileIcon kind={file.kind} size={22} className="h-11 w-11" />
        {file.favorite && (
          <Star size={16} className="fill-amber-400 text-amber-400" aria-label="Favorite" />
        )}
      </div>
      <p className="truncate text-sm font-semibold" title={file.name}>
        {file.name}
      </p>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
        {formatBytes(file.sizeBytes)} · {formatDate(file.modifiedAt)}
      </p>
      {file.rating > 0 && <RatingStars rating={file.rating} className="mt-2" />}
    </div>
  );
}
