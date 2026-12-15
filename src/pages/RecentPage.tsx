import { previewFiles } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";
import { FileRow } from "@/components/files";

export function RecentPage() {
  const recent = [...previewFiles]
    .sort((a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime())
    .slice(0, 5);
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Recent Files" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Recent Files</h1>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        {recent.map((f) => (
          <FileRow key={f.id} file={f} />
        ))}
      </div>
    </div>
  );
}
