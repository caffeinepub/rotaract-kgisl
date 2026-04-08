import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { ImageUpload } from "@/components/ImageUpload";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  useAddAward,
  useAwards,
  useDeleteAward,
  useUpdateAward,
} from "@/hooks/useAwards";
import type { Award, CreateAwardInput, UpdateAwardInput } from "@/types";
import { Pencil, Plus, Trash2, Trophy, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "./Dashboard";

function AwardModal({
  award,
  onClose,
}: { award?: Award; onClose: () => void }) {
  const [form, setForm] = useState<CreateAwardInput>(
    award
      ? {
          recipientName: award.recipientName,
          title: award.title,
          description: award.description,
          badgeImage: award.badgeImage,
          year: award.year,
        }
      : {
          recipientName: "",
          title: "",
          description: "",
          badgeImage: undefined,
          year: new Date().getFullYear().toString(),
        },
  );
  const add = useAddAward();
  const update = useUpdateAward();
  const isPending = add.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (award) {
        await update.mutateAsync({ ...form, id: award.id } as UpdateAwardInput);
        toast.success("Award updated");
      } else {
        await add.mutateAsync(form);
        toast.success("Award added");
      }
      onClose();
    } catch {
      toast.error("Failed to save award");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="award-modal"
    >
      <GoldCard
        variant="featured"
        padding="lg"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-foreground text-lg">
            {award ? "Edit Award" : "Add Award"}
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
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="aw-recipient"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Recipient Name
              </label>
              <input
                id="aw-recipient"
                type="text"
                required
                value={form.recipientName}
                onChange={(e) =>
                  setForm({ ...form, recipientName: e.target.value })
                }
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="award-recipient-input"
              />
            </div>
            <div>
              <label
                htmlFor="aw-year"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Year
              </label>
              <input
                id="aw-year"
                type="number"
                required
                min="2000"
                max="2100"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="award-year-input"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="aw-title"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Award Title
            </label>
            <input
              id="aw-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="award-title-input"
            />
          </div>
          <div>
            <label
              htmlFor="aw-desc"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Description
            </label>
            <textarea
              id="aw-desc"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none"
              data-ocid="award-desc-input"
            />
          </div>
          <ImageUpload
            label="Badge Image (optional)"
            value={form.badgeImage}
            onChange={(blob) => setForm({ ...form, badgeImage: blob })}
            data-ocid="award-badge-upload"
          />
          <div className="flex gap-3 pt-1">
            <GoldButton
              type="submit"
              size="md"
              disabled={isPending}
              className="flex-1"
              data-ocid="award-save-btn"
            >
              {isPending ? (
                <LoadingSpinner size="sm" />
              ) : award ? (
                "Save Changes"
              ) : (
                "Add Award"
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
          Delete Award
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

export default function AdminAwards() {
  const { data: awards, isLoading } = useAwards();
  const del = useDeleteAward();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Award | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Award | undefined>();

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      toast.success("Award deleted");
      setDeleteTarget(undefined);
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <AdminLayout active="/admin/awards" title="Manage Awards">
      <div className="flex justify-between items-center mb-5">
        <p className="font-body text-sm text-muted-foreground">
          {awards?.length ?? 0} award{(awards?.length ?? 0) !== 1 ? "s" : ""}
        </p>
        <GoldButton
          type="button"
          size="sm"
          onClick={() => {
            setEditTarget(undefined);
            setModalOpen(true);
          }}
          data-ocid="add-award-btn"
        >
          <Plus size={15} /> Add Award
        </GoldButton>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <LoadingSpinner size="lg" label="Loading..." />
        </div>
      ) : !awards?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="awards-empty"
        >
          <Trophy size={28} className="text-primary/40 mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-2">
            No Awards Yet
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Record achievements and recognitions for club members.
          </p>
          <GoldButton
            type="button"
            size="sm"
            onClick={() => {
              setEditTarget(undefined);
              setModalOpen(true);
            }}
          >
            <Plus size={15} /> Add Award
          </GoldButton>
        </GoldCard>
      ) : (
        <div className="space-y-2.5" data-ocid="awards-list">
          {awards.map((a) => (
            <GoldCard
              key={a.id}
              variant="default"
              padding="sm"
              className="flex items-center gap-4"
              data-ocid={`award-row-${a.id}`}
            >
              {a.badgeImage ? (
                <img
                  src={a.badgeImage.getDirectURL()}
                  alt={a.title}
                  className="w-12 h-12 rounded object-cover border border-primary/30 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                  <Trophy size={18} className="text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground text-sm truncate">
                  {a.title}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {a.recipientName} · {a.year}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditTarget(a);
                    setModalOpen(true);
                  }}
                  className="p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="Edit"
                  data-ocid={`edit-award-${a.id}`}
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(a)}
                  className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label="Delete"
                  data-ocid={`delete-award-${a.id}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </GoldCard>
          ))}
        </div>
      )}

      {modalOpen && (
        <AwardModal
          award={editTarget}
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
