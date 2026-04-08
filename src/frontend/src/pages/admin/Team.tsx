import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { ImageUpload } from "@/components/ImageUpload";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  useAddTeamMember,
  useDeleteTeamMember,
  useTeamMembers,
  useUpdateTeamMember,
} from "@/hooks/useTeamMembers";
import type {
  CreateTeamMemberInput,
  TeamMember,
  UpdateTeamMemberInput,
} from "@/types";
import { Pencil, Plus, Trash2, Users, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "./Dashboard";

function TeamModal({
  member,
  nextOrder,
  onClose,
}: { member?: TeamMember; nextOrder: number; onClose: () => void }) {
  const [form, setForm] = useState<CreateTeamMemberInput>(
    member
      ? {
          name: member.name,
          position: member.position,
          bio: member.bio,
          photo: member.photo,
          displayOrder: member.displayOrder,
          isCharterMember: member.isCharterMember,
        }
      : {
          name: "",
          position: "",
          bio: "",
          photo: undefined,
          displayOrder: nextOrder,
          isCharterMember: false,
        },
  );
  const add = useAddTeamMember();
  const update = useUpdateTeamMember();
  const isPending = add.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (member) {
        await update.mutateAsync({
          ...form,
          id: member.id,
        } as UpdateTeamMemberInput);
        toast.success("Member updated");
      } else {
        await add.mutateAsync(form);
        toast.success("Member added");
      }
      onClose();
    } catch {
      toast.error("Failed to save");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="team-modal"
    >
      <GoldCard
        variant="featured"
        padding="lg"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-foreground text-lg">
            {member ? "Edit Member" : "Add Team Member"}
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
                htmlFor="mem-name"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Full Name
              </label>
              <input
                id="mem-name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="member-name-input"
              />
            </div>
            <div>
              <label
                htmlFor="mem-pos"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Position
              </label>
              <input
                id="mem-pos"
                type="text"
                required
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="member-position-input"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="mem-bio"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Bio
            </label>
            <textarea
              id="mem-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none"
              data-ocid="member-bio-input"
            />
          </div>
          <div className="flex items-center gap-4">
            <div>
              <label
                htmlFor="mem-order"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Display Order
              </label>
              <input
                id="mem-order"
                type="number"
                required
                min="1"
                value={form.displayOrder}
                onChange={(e) =>
                  setForm({ ...form, displayOrder: Number(e.target.value) })
                }
                className="w-24 bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="member-order-input"
              />
            </div>
            <div className="flex items-center gap-2 mt-5">
              <input
                id="mem-charter"
                type="checkbox"
                checked={form.isCharterMember}
                onChange={(e) =>
                  setForm({ ...form, isCharterMember: e.target.checked })
                }
                className="w-4 h-4 accent-primary rounded"
                data-ocid="member-charter-checkbox"
              />
              <label
                htmlFor="mem-charter"
                className="text-sm font-body text-foreground cursor-pointer"
              >
                Charter Member
              </label>
            </div>
          </div>
          <ImageUpload
            label="Photo (optional)"
            value={form.photo}
            onChange={(blob) => setForm({ ...form, photo: blob })}
            data-ocid="member-photo-upload"
          />
          <div className="flex gap-3 pt-1">
            <GoldButton
              type="submit"
              size="md"
              disabled={isPending}
              className="flex-1"
              data-ocid="member-save-btn"
            >
              {isPending ? (
                <LoadingSpinner size="sm" />
              ) : member ? (
                "Save Changes"
              ) : (
                "Add Member"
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
          Remove Member
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-5">
          Remove <span className="text-foreground font-medium">{label}</span>?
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
            Remove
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

export default function AdminTeam() {
  const { data: members, isLoading } = useTeamMembers();
  const del = useDeleteTeamMember();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<TeamMember | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | undefined>();

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      toast.success("Member removed");
      setDeleteTarget(undefined);
    } catch {
      toast.error("Failed to remove");
    }
  };

  return (
    <AdminLayout active="/admin/team" title="Manage Team">
      <div className="flex justify-between items-center mb-5">
        <p className="font-body text-sm text-muted-foreground">
          {members?.length ?? 0} member{(members?.length ?? 0) !== 1 ? "s" : ""}
        </p>
        <GoldButton
          type="button"
          size="sm"
          onClick={() => {
            setEditTarget(undefined);
            setModalOpen(true);
          }}
          data-ocid="add-member-btn"
        >
          <Plus size={15} /> Add Member
        </GoldButton>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <LoadingSpinner size="lg" label="Loading..." />
        </div>
      ) : !members?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="team-empty"
        >
          <Users size={28} className="text-primary/40 mx-auto mb-3" />
          <p className="font-display font-semibold text-foreground mb-2">
            No Team Members Yet
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Add your board members and leadership team.
          </p>
          <GoldButton
            type="button"
            size="sm"
            onClick={() => {
              setEditTarget(undefined);
              setModalOpen(true);
            }}
          >
            <Plus size={15} /> Add Member
          </GoldButton>
        </GoldCard>
      ) : (
        <div className="space-y-2.5" data-ocid="team-list">
          {members.map((m) => (
            <GoldCard
              key={m.id}
              variant="default"
              padding="sm"
              className="flex items-center gap-4"
              data-ocid={`member-row-${m.id}`}
            >
              {m.photo ? (
                <img
                  src={m.photo.getDirectURL()}
                  alt={m.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-primary/30 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full border-2 border-primary/30 bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="font-display font-bold text-primary text-sm">
                    {m.name.charAt(0)}
                  </span>
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-display font-semibold text-foreground text-sm truncate">
                    {m.name}
                  </p>
                  {m.isCharterMember && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-body bg-primary/20 text-primary border border-primary/30 shrink-0">
                      Charter
                    </span>
                  )}
                </div>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {m.position} · #{m.displayOrder}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditTarget(m);
                    setModalOpen(true);
                  }}
                  className="p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="Edit"
                  data-ocid={`edit-member-${m.id}`}
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(m)}
                  className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label="Remove"
                  data-ocid={`delete-member-${m.id}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </GoldCard>
          ))}
        </div>
      )}

      {modalOpen && (
        <TeamModal
          member={editTarget}
          nextOrder={(members?.length ?? 0) + 1}
          onClose={() => {
            setModalOpen(false);
            setEditTarget(undefined);
          }}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          label={deleteTarget.name}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(undefined)}
        />
      )}
    </AdminLayout>
  );
}
