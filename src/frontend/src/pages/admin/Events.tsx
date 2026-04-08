import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  useAddEvent,
  useDeleteEvent,
  useEvents,
  useUpdateEvent,
} from "@/hooks/useEvents";
import type { CreateEventInput, Event, UpdateEventInput } from "@/types";
import { Calendar, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "./Dashboard";

function EventModal({
  event,
  onClose,
}: { event?: Event; onClose: () => void }) {
  const [form, setForm] = useState<CreateEventInput>(
    event
      ? { title: event.title, date: event.date, description: event.description }
      : { title: "", date: "", description: "" },
  );
  const add = useAddEvent();
  const update = useUpdateEvent();
  const isPending = add.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (event) {
        await update.mutateAsync({ ...form, id: event.id } as UpdateEventInput);
        toast.success("Event updated");
      } else {
        await add.mutateAsync(form);
        toast.success("Event added");
      }
      onClose();
    } catch {
      toast.error("Failed to save event");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="event-modal"
    >
      <GoldCard variant="featured" padding="lg" className="w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-foreground text-lg">
            {event ? "Edit Event" : "Add Event"}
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
          <div>
            <label
              htmlFor="ev-title"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Title
            </label>
            <input
              id="ev-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="event-title-input"
            />
          </div>
          <div>
            <label
              htmlFor="ev-date"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Date
            </label>
            <input
              id="ev-date"
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="event-date-input"
            />
          </div>
          <div>
            <label
              htmlFor="ev-desc"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Description
            </label>
            <textarea
              id="ev-desc"
              required
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none"
              data-ocid="event-desc-input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <GoldButton
              type="submit"
              size="md"
              disabled={isPending}
              className="flex-1"
              data-ocid="event-save-btn"
            >
              {isPending ? (
                <LoadingSpinner size="sm" />
              ) : event ? (
                "Save Changes"
              ) : (
                "Add Event"
              )}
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
  label,
  onConfirm,
  onCancel,
}: { label: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="delete-confirm-modal"
    >
      <GoldCard variant="featured" padding="lg" className="w-full max-w-sm">
        <h3 className="font-display font-bold text-foreground text-lg mb-2">
          Delete Event
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-5">
          Delete <span className="text-foreground font-medium">"{label}"</span>?
          This cannot be undone.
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

export default function AdminEvents() {
  const { data: events, isLoading } = useEvents();
  const del = useDeleteEvent();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Event | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Event | undefined>();

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      toast.success("Event deleted");
      setDeleteTarget(undefined);
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <AdminLayout active="/admin/events" title="Manage Events">
      <div className="flex justify-between items-center mb-5">
        <p className="font-body text-sm text-muted-foreground">
          {events?.length ?? 0} event{(events?.length ?? 0) !== 1 ? "s" : ""}
        </p>
        <GoldButton
          type="button"
          size="sm"
          onClick={() => {
            setEditTarget(undefined);
            setModalOpen(true);
          }}
          data-ocid="add-event-btn"
        >
          <Plus size={15} /> Add Event
        </GoldButton>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <LoadingSpinner size="lg" label="Loading..." />
        </div>
      ) : !events?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="events-empty"
        >
          <Calendar size={28} className="text-primary/40 mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-2">
            No Events Yet
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Create your first event to start building the gallery.
          </p>
          <GoldButton
            type="button"
            size="sm"
            onClick={() => {
              setEditTarget(undefined);
              setModalOpen(true);
            }}
          >
            <Plus size={15} /> Add Event
          </GoldButton>
        </GoldCard>
      ) : (
        <div className="space-y-2.5" data-ocid="events-list">
          {events.map((ev) => (
            <GoldCard
              key={ev.id}
              variant="default"
              padding="sm"
              className="flex items-center gap-4"
              data-ocid={`event-row-${ev.id}`}
            >
              <div className="p-2 rounded-md bg-primary/10 border border-primary/20 shrink-0">
                <Calendar size={15} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground text-sm truncate">
                  {ev.title}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {ev.date}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditTarget(ev);
                    setModalOpen(true);
                  }}
                  className="p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="Edit"
                  data-ocid={`edit-event-${ev.id}`}
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(ev)}
                  className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label="Delete"
                  data-ocid={`delete-event-${ev.id}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </GoldCard>
          ))}
        </div>
      )}

      {modalOpen && (
        <EventModal
          event={editTarget}
          onClose={() => {
            setModalOpen(false);
            setEditTarget(undefined);
          }}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          label={deleteTarget.title}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(undefined)}
        />
      )}
    </AdminLayout>
  );
}
