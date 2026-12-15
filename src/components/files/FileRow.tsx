import { Star } from "lucide-react";
import type { FileItem } from "@/types";
import { formatBytes, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { FileIcon } from "./FileIcon";
import { RatingStars } from "@/components/ui";

export function FileRow({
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
        "flex cursor-pointer items-center gap-3 border-b border-slate-100 px-4 py-2.5 transition-colors last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60",
        selected && "bg-brand-50 dark:bg-brand-950/40",
      )}
    >
      <FileIcon kind={file.kind} size={18} className="h-9 w-9" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium" title={file.name}>
          {file.name}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{file.owner}</p>
      </div>
      <div className="hidden w-28 text-right text-xs text-slate-500 dark:text-slate-400 md:block">
        {formatDate(file.modifiedAt)}
      </div>
      <div className="hidden w-20 text-right text-xs text-slate-500 dark:text-slate-400 sm:block">
        {formatBytes(file.sizeBytes)}
      </div>
      <div className="hidden w-24 justify-end lg:flex">
        {file.rating > 0 ? (
          <RatingStars rating={file.rating} size={12} />
        ) : (
          <span className="text-xs text-slate-400">—</span>
        )}
      </div>
      <span className="flex w-6 justify-center">
        {file.favorite && (
          <Star size={14} className="fill-amber-400 text-amber-400" aria-label="Favorite" />
        )}
      </span>
    </div>
  );
}
