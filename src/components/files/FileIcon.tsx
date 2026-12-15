import {
  Folder,
  Image as ImageIcon,
  Video,
  Music,
  FileText,
  Archive,
  Code2,
  File,
  type LucideIcon,
} from "lucide-react";
import type { FileKind } from "@/types";
import { cn } from "@/lib/utils";

const KIND_MAP: Record<FileKind, { icon: LucideIcon; classes: string }> = {
  folder: {
    icon: Folder,
    classes: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  },
  image: {
    icon: ImageIcon,
    classes: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
  },
  video: {
    icon: Video,
    classes: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
  },
  audio: {
    icon: Music,
    classes: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  },
  document: {
    icon: FileText,
    classes: "bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
  },
  archive: {
    icon: Archive,
    classes: "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300",
  },
  code: {
    icon: Code2,
    classes: "bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-400",
  },
  other: {
    icon: File,
    classes: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
  },
};

export function FileIcon({
  kind,
  size = 20,
  className,
}: {
  kind: FileKind;
  size?: number;
  className?: string;
}) {
  const { icon: Icon, classes } = KIND_MAP[kind];
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg",
        classes,
        className,
      )}
      aria-hidden
    >
      <Icon size={size} />
    </span>
  );
}
