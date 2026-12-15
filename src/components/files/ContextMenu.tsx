import { useEffect } from "react";
import {
  Eye,
  Download,
  Star,
  Share2,
  Pencil,
  Trash2,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ContextMenuAction {
  id: string;
  label: string;
  icon: LucideIcon;
  danger?: boolean;
  onClick: () => void;
}

export function ContextMenu({
  x,
  y,
  actions,
  onClose,
}: {
  x: number;
  y: number;
  actions: ContextMenuAction[];
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onClick = () => onClose();
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [onClose]);

  return (
    <div
      role="menu"
      aria-label="File actions"
      className="fixed z-[95] w-52 animate-scale-in overflow-hidden rounded-xl border border-slate-200 bg-white py-1.5 shadow-popover dark:border-slate-700 dark:bg-slate-900"
      style={{ left: x, top: y }}
    >
      {actions.map((action) => (
        <button
          key={action.id}
          type="button"
          role="menuitem"
          onClick={(e) => {
            e.stopPropagation();
            action.onClick();
            onClose();
          }}
          className={cn(
            "flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm transition-colors",
            action.danger
              ? "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
          )}
        >
          <action.icon size={15} aria-hidden />
          {action.label}
        </button>
      ))}
    </div>
  );
}

/** Default file actions for the preview UI (real ops land in Phase 06). */
export function defaultFileActions(handlers: {
  onPreview: () => void;
  onDownload: () => void;
  onFavorite: () => void;
  onShare: () => void;
  onRename: () => void;
  onTrash: () => void;
  onRestore?: () => void;
}): ContextMenuAction[] {
  const actions: ContextMenuAction[] = [
    { id: "preview", label: "Preview", icon: Eye, onClick: handlers.onPreview },
    { id: "download", label: "Download", icon: Download, onClick: handlers.onDownload },
    { id: "favorite", label: "Toggle favorite", icon: Star, onClick: handlers.onFavorite },
    { id: "share", label: "Share", icon: Share2, onClick: handlers.onShare },
    { id: "rename", label: "Rename", icon: Pencil, onClick: handlers.onRename },
  ];
  if (handlers.onRestore) {
    actions.push({ id: "restore", label: "Restore", icon: RotateCcw, onClick: handlers.onRestore });
  } else {
    actions.push({
      id: "trash",
      label: "Move to trash",
      icon: Trash2,
      danger: true,
      onClick: handlers.onTrash,
    });
  }
  return actions;
}
