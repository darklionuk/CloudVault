import { Star } from "lucide-react";
import { FileCard } from "@/components/files";
import { EmptyState } from "@/components/ui";
import { previewFiles } from "@/services/previewData";
import { Breadcrumb } from "@/components/layout";

export function FavoritesPage() {
  const favorites = previewFiles.filter((f) => f.favorite && !f.trashed);
  return (
    <div className="space-y-4">
      <div>
        <Breadcrumb items={[{ label: "Favorites" }]} />
        <h1 className="text-2xl font-bold tracking-tight">Favorites</h1>
      </div>
      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          message="Star files to save them here."
          icon={<Star size={24} aria-hidden />}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((f) => (
            <FileCard key={f.id} file={f} />
          ))}
        </div>
      )}
    </div>
  );
}
