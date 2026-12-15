import { ArrowUpDown } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { previewFolders } from "@/services/previewData";
import { FolderCard } from "@/components/files/FolderCard";
import { Breadcrumb } from "@/components/layout";

export function FolderPage() {
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "My Folders" }]} />
        <h1 className="text-2xl font-bold tracking-tight">My Folders</h1>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {previewFolders.map((folder) => (
          <FolderCard key={folder.id} folder={folder} />
        ))}
      </div>
      <EmptyState
        title="Folder management (Phase 05)"
        message="Create, rename, and organize folders — coming in Phase 05."
        icon={<ArrowUpDown size={24} aria-hidden />}
        action={<span className="text-xs text-slate-400">Using temporary preview data only.</span>}
      />
    </div>
  );
}
