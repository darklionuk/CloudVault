import { MessageSquare } from "lucide-react";
import { RatingStars, Badge, EmptyState } from "@/components/ui";
import { previewReviews } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";

export function ReviewsPage() {
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Reviews" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
      </div>
      <div className="grid gap-4">
        {previewReviews.map((r) => (
          <div
            key={r.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{r.fileName}</span>
                {r.mine && <Badge tone="brand">Yours</Badge>}
              </div>
              <RatingStars rating={r.rating} size={14} />
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300">"{r.comment}"</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>
                By{" "}
                <span className="font-medium text-slate-700 dark:text-slate-200">{r.author}</span>
              </span>
              <span>·</span>
              <span>{new Date(r.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
      <EmptyState
        title="Review system (Phase 08)"
        message="Rate and comment on files — coming in Phase 08."
        icon={<MessageSquare size={24} aria-hidden />}
      />
    </div>
  );
}
