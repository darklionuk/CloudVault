import { useCallback, useMemo } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FolderItem } from "@/types";

export interface TreeNode {
  folder: FolderItem;
  children: TreeNode[];
  depth: number;
}

function buildTree(folders: FolderItem[], parentId: string | null = null, depth = 0): TreeNode[] {
  return folders
    .filter((f) => f.parentId === parentId)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((folder) => ({
      folder,
      children: buildTree(folders, folder.id, depth + 1),
      depth,
    }));
}

export function FolderTree({
  folders,
  selectedId,
  onSelect,
  expandedIds,
  toggleExpanded,
}: {
  folders: FolderItem[];
  selectedId?: string;
  onSelect?: (folder: FolderItem) => void;
  expandedIds: Set<string>;
  toggleExpanded: (id: string) => void;
}) {
  const tree = useMemo(() => buildTree(folders), [folders]);

  const renderNode = useCallback(
    (node: TreeNode) => {
      const isExpanded = expandedIds.has(node.folder.id);
      const hasChildren = node.children.length > 0;
      return (
        <div key={node.folder.id} className="select-none">
          <button
            type="button"
            onClick={() => {
              onSelect?.(node.folder);
              if (hasChildren) toggleExpanded(node.folder.id);
            }}
            className={cn(
              "flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm transition-colors",
              selectedId === node.folder.id
                ? "bg-brand-600 text-white"
                : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
            )}
          >
            {hasChildren && (
              <span
                aria-label={isExpanded ? "Collapse" : "Expand"}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(node.folder.id);
                }}
                className="shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </span>
            )}
            {!hasChildren && <span className="w-3.5 shrink-0" />}
            <span className="truncate">{node.folder.name}</span>
          </button>
          {isExpanded && hasChildren && (
            <div className="ml-4 border-l border-slate-200 pl-1 dark:border-slate-800">
              {node.children.map((c) => renderNode(c))}
            </div>
          )}
        </div>
      );
    },
    [expandedIds, selectedId, onSelect, toggleExpanded],
  );

  return <div className="space-y-0.5">{tree.map((n) => renderNode(n))}</div>;
}
