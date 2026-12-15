import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  onClick?: () => void;
}

/** Breadcrumb trail with home shortcut. Last item is the current page. */
export function Breadcrumb({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1 text-sm", className)}>
      <button
        type="button"
        aria-label="Home"
        onClick={items[0]?.onClick}
        className="rounded p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
      >
        <Home size={15} aria-hidden />
      </button>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <span key={`${item.label}-${i}`} className="flex items-center gap-1">
            <ChevronRight size={14} className="text-slate-300 dark:text-slate-600" aria-hidden />
            {isLast || !item.onClick ? (
              <span
                aria-current={isLast ? "page" : undefined}
                className="font-medium text-slate-700 dark:text-slate-200"
              >
                {item.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={item.onClick}
                className="rounded text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
              >
                {item.label}
              </button>
            )}
          </span>
        );
      })}
    </nav>
  );
}
