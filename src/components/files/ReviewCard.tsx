import { useState } from "react";
import { ThumbsUp, Flag, Edit3, Trash2, Reply } from "lucide-react";
import { Badge, RatingStars } from "@/components/ui";
import type { ReviewItem } from "@/types";

export function ReviewCard({
  review,
  mine,
  isAdmin,
  onEdit,
  onDelete,
  onReply,
  onReact,
  onReport,
}: {
  review: ReviewItem;
  mine?: boolean;
  isAdmin?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onReply?: () => void;
  onReact?: (r: "helpful" | "thanks" | "like") => void;
  onReport?: () => void;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">{review.author}</span>
          {mine && <Badge tone="brand">Yours</Badge>}
        </div>
        <span className="text-xs text-slate-400">{new Date(review.createdAt).toLocaleDateString()}</span>
      </div>
      <div className="mt-1"><RatingStars rating={review.rating} size={14} /></div>
      <p className="mt-2 text-sm text-slate-800 dark:text-slate-200">"{review.comment}"</p>

      <div className="mt-3 flex items-center gap-2">
        {onReply && <button onClick={onReply} aria-label="Reply" className="rounded-lg px-2 py-1 text-xs font-medium text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/30"><Reply size={14} /> Reply</button>}
        {onReact && (
          <>
            {["helpful", "thanks", "like"].map((r) => (
              <button key={r} onClick={() => onReact?.(r as "helpful" | "thanks" | "like")} aria-label={r} className="rounded-lg p-1 text-xs text-slate-500 hover:text-brand-600 dark:hover:text-brand-400" title={r}><ThumbsUp size={14} /></button>
            ))}
          </>
        )}
        {mine && onEdit && <button onClick={onEdit} aria-label="Edit" className="rounded-lg p-1 text-xs text-slate-500 hover:text-amber-600"><Edit3 size={14} /></button>}
        {(mine || isAdmin) && onDelete && <button onClick={onDelete} aria-label="Delete" className="rounded-lg p-1 text-xs text-slate-500 hover:text-red-500"><Trash2 size={14} /></button>}
        {onReport && <button onClick={onReport} aria-label="Report" className="rounded-lg p-1 text-xs text-slate-500 hover:text-amber-600"><Flag size={14} /></button>}
      </div>
    </div>
  );
}
