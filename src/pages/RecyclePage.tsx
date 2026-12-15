import { Trash2 } from "lucide-react";
import { EmptyState } from "@/components/ui";
import { previewFiles } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";
import { FileRow } from "@/components/files";

export function RecyclePage() {
  const trashed = previewFiles.filter((f) => f.trashed);
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Recycle Bin" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Recycle Bin</h1>
      </div>
      {trashed.length === 0 ? (
        <EmptyState
          title="Bin is empty"
          message="Deleted items appear here temporarily."
          icon={<Trash2 size={24} aria-hidden />}
        />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
          {trashed.map((f) => (
            <FileRow key={f.id} file={f} />
          ))}
        </div>
      )}
    </div>
  );
}
