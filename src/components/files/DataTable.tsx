import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type SortDir = "asc" | "desc" | null;

export interface ColumnDef<T> {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  render?: (item: T) => ReactNode;
  sortKey?: string;
}

export function DataTable<T>({
  columns,
  rows,
  sortKey,
  sortDir,
  onSort,
  rowKey,
  selectedKeys,
  onSelectRow,
}: {
  columns: ColumnDef<T>[];
  rows: T[];
  sortKey?: string;
  sortDir?: SortDir;
  onSort?: (key: string, dir: SortDir) => void;
  rowKey: (r: T) => string;
  selectedKeys?: Set<string>;
  onSelectRow?: (key: string, item: T) => void;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wider text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
          <tr>
            {onSelectRow && <th className="w-9 px-3 py-2.5" />}
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  "px-3 py-2.5",
                  col.align === "right" && "text-right",
                  col.align === "center" && "text-center",
                  col.sortKey && "cursor-pointer select-none",
                )}
                onClick={() =>
                  col.sortKey && onSort?.(col.sortKey, sortDir === "asc" ? "desc" : "asc")
                }
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {col.sortKey &&
                    (sortKey === col.sortKey ? (
                      sortDir === "asc" ? (
                        <ArrowUp size={13} aria-hidden />
                      ) : (
                        <ArrowDown size={13} aria-hidden />
                      )
                    ) : (
                      <ArrowUpDown size={13} className="opacity-40" aria-hidden />
                    ))}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map((row) => {
            const key = rowKey(row);
            const isSel = selectedKeys?.has(key) ?? false;
            return (
              <tr
                key={key}
                className={cn(
                  "group transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50",
                  isSel && "bg-brand-50 dark:bg-brand-950/30",
                )}
              >
                {onSelectRow && (
                  <td className="px-3 py-2">
                    <input
                      type="checkbox"
                      checked={isSel}
                      onChange={() => onSelectRow(key, row)}
                      aria-label={`Select row ${key}`}
                      className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 dark:border-slate-600"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-3 py-2",
                      col.align === "right" && "text-right",
                      col.align === "center" && "text-center",
                    )}
                  >
                    {col.render
                      ? col.render(row)
                      : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td
                colSpan={columns.length + (onSelectRow ? 1 : 0)}
                className="px-3 py-8 text-center text-sm text-slate-400"
              >
                No results.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
