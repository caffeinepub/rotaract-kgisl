import type { ExternalBlob } from "@/backend";
import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { ImageUpload } from "@/components/ImageUpload";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useEvents } from "@/hooks/useEvents";
import {
  useAddGalleryPhoto,
  useDeleteGalleryPhoto,
  useGalleryByEvent,
} from "@/hooks/useGallery";
import type { CreateGalleryPhotoInput, GalleryPhoto } from "@/types";
import { Image, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "./Dashboard";

function UploadModal({
  eventId,
  currentCount,
  onClose,
}: { eventId: number; currentCount: number; onClose: () => void }) {
  const [image, setImage] = useState<ExternalBlob | undefined>();
  const [caption, setCaption] = useState("");
  const add = useAddGalleryPhoto();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image) {
      toast.error("Please select an image");
      return;
    }
    try {
      const input: CreateGalleryPhotoInput = {
        eventId,
        image,
        caption,
        displayOrder: currentCount + 1,
      };
      await add.mutateAsync(input);
      toast.success("Photo uploaded");
      onClose();
    } catch {
      toast.error("Failed to upload photo");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="gallery-upload-modal"
    >
      <GoldCard variant="featured" padding="lg" className="w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-foreground text-lg">
            Upload Photo
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-muted-foreground hover:text-foreground transition-smooth"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <ImageUpload
            label="Photo"
            value={image}
            onChange={setImage}
            data-ocid="gallery-photo-upload"
          />
          <div>
            <label
              htmlFor="photo-caption"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Caption (optional)
            </label>
            <input
              id="photo-caption"
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Brief description..."
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="photo-caption-input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <GoldButton
              type="submit"
              size="md"
              disabled={add.isPending || !image}
              className="flex-1"
              data-ocid="photo-upload-btn"
            >
              {add.isPending ? <LoadingSpinner size="sm" /> : "Upload Photo"}
            </GoldButton>
            <GoldButton
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
            >
              Cancel
            </GoldButton>
          </div>
        </form>
      </GoldCard>
    </div>
  );
}

function DeleteConfirm({
  onConfirm,
  onCancel,
}: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="delete-confirm-modal"
    >
      <GoldCard variant="featured" padding="lg" className="w-full max-w-sm">
        <h3 className="font-display font-bold text-foreground text-lg mb-2">
          Delete Photo
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-5">
          Delete this photo? This cannot be undone.
        </p>
        <div className="flex gap-3">
          <GoldButton
            type="button"
            variant="destructive"
            size="md"
            onClick={onConfirm}
            className="flex-1"
            data-ocid="delete-confirm-btn"
          >
            Delete
          </GoldButton>
          <GoldButton
            type="button"
            variant="outline"
            size="md"
            onClick={onCancel}
            className="flex-1"
          >
            Cancel
          </GoldButton>
        </div>
      </GoldCard>
    </div>
  );
}

function PhotoGrid({ eventId }: { eventId: number }) {
  const { data: photos, isLoading } = useGalleryByEvent(eventId);
  const del = useDeleteGalleryPhoto();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<GalleryPhoto | undefined>();

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      toast.success("Photo deleted");
      setDeleteTarget(undefined);
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-32">
        <LoadingSpinner size="md" />
      </div>
    );

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <p className="font-body text-sm text-muted-foreground">
          {photos?.length ?? 0} photo{(photos?.length ?? 0) !== 1 ? "s" : ""}
        </p>
        <GoldButton
          type="button"
          size="sm"
          onClick={() => setUploadOpen(true)}
          data-ocid="upload-photo-btn"
        >
          <Plus size={15} /> Upload Photo
        </GoldButton>
      </div>
      {!photos?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="gallery-empty"
        >
          <Image size={28} className="text-primary/40 mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-2">
            No Photos Yet
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Upload the first photo for this event.
          </p>
          <GoldButton
            type="button"
            size="sm"
            onClick={() => setUploadOpen(true)}
          >
            <Plus size={15} /> Upload Photo
          </GoldButton>
        </GoldCard>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
          data-ocid="gallery-grid"
        >
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="relative group rounded-lg overflow-hidden border border-primary/20 bg-card aspect-square"
              data-ocid={`gallery-photo-${photo.id}`}
            >
              <img
                src={photo.image.getDirectURL()}
                alt={photo.caption || "Gallery photo"}
                className="w-full h-full object-cover"
              />
              {photo.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-background/80 px-2 py-1">
                  <p className="text-xs font-body text-foreground truncate">
                    {photo.caption}
                  </p>
                </div>
              )}
              <button
                type="button"
                onClick={() => setDeleteTarget(photo)}
                className="absolute top-2 right-2 p-1.5 rounded bg-background/80 text-destructive opacity-0 group-hover:opacity-100 transition-smooth hover:bg-destructive hover:text-destructive-foreground"
                aria-label="Delete photo"
                data-ocid={`delete-photo-${photo.id}`}
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
      {uploadOpen && (
        <UploadModal
          eventId={eventId}
          currentCount={photos?.length ?? 0}
          onClose={() => setUploadOpen(false)}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(undefined)}
        />
      )}
    </>
  );
}

export default function AdminGallery() {
  const { data: events, isLoading: evLoading } = useEvents();
  const [selectedEventId, setSelectedEventId] = useState<number | undefined>();
  const selectedEvent = events?.find((e) => e.id === selectedEventId);

  return (
    <AdminLayout active="/admin/gallery" title="Manage Gallery">
      <div className="mb-6">
        <label
          htmlFor="event-selector"
          className="block text-sm font-body font-medium text-foreground mb-2"
        >
          Select Event
        </label>
        {evLoading ? (
          <div className="flex items-center gap-2">
            <LoadingSpinner size="sm" />
            <span className="text-sm text-muted-foreground font-body">
              Loading events...
            </span>
          </div>
        ) : !events?.length ? (
          <GoldCard
            variant="dark"
            padding="md"
            className="text-center"
            data-ocid="no-events-warning"
          >
            <p className="font-body text-sm text-muted-foreground">
              No events found.{" "}
              <a href="/admin/events" className="text-primary hover:underline">
                Create an event first
              </a>{" "}
              to manage its gallery.
            </p>
          </GoldCard>
        ) : (
          <select
            id="event-selector"
            value={selectedEventId ?? ""}
            onChange={(e) =>
              setSelectedEventId(
                e.target.value ? Number(e.target.value) : undefined,
              )
            }
            className="w-full max-w-sm bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
            data-ocid="event-selector"
          >
            <option value="">— Choose an event —</option>
            {events.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title}
              </option>
            ))}
          </select>
        )}
      </div>

      {selectedEventId && selectedEvent ? (
        <div>
          <div className="flex items-center gap-2 mb-5 pb-4 border-b border-primary/20">
            <span className="font-display font-bold text-primary">
              {selectedEvent.title}
            </span>
            <span className="font-body text-sm text-muted-foreground">
              · {selectedEvent.date}
            </span>
          </div>
          <PhotoGrid eventId={selectedEventId} />
        </div>
      ) : events?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="gallery-select-event"
        >
          <Image size={36} className="text-primary/30 mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-1">
            Select an Event
          </p>
          <p className="font-body text-sm text-muted-foreground">
            Choose an event above to manage its photos.
          </p>
        </GoldCard>
      ) : null}
    </AdminLayout>
  );
}
