import { GoldButton } from "@/components/GoldButton";
import { GoldCard } from "@/components/GoldCard";
import { ImageUpload } from "@/components/ImageUpload";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import {
  useAddProject,
  useDeleteProject,
  useProjects,
  useUpdateProject,
} from "@/hooks/useProjects";
import type { CreateProjectInput, Project, UpdateProjectInput } from "@/types";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "./Dashboard";

const CATEGORIES = [
  { value: "community", label: "Community Service" },
  { value: "health", label: "Health" },
  { value: "education", label: "Education" },
  { value: "environment", label: "Environment" },
  { value: "professionalDevelopment", label: "Professional Development" },
];

function ProjectModal({
  project,
  onClose,
}: { project?: Project; onClose: () => void }) {
  const [form, setForm] = useState<CreateProjectInput>(
    project
      ? {
          title: project.title,
          description: project.description,
          category: project.category,
          year: project.year,
          posterImage: project.posterImage,
        }
      : {
          title: "",
          description: "",
          category: "community",
          year: new Date().getFullYear().toString(),
          posterImage: undefined,
        },
  );
  const add = useAddProject();
  const update = useUpdateProject();
  const isPending = add.isPending || update.isPending;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (project) {
        await update.mutateAsync({
          ...form,
          id: project.id,
        } as UpdateProjectInput);
        toast.success("Project updated");
      } else {
        await add.mutateAsync(form);
        toast.success("Project added");
      }
      onClose();
    } catch {
      toast.error("Failed to save project");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      data-ocid="project-modal"
    >
      <GoldCard
        variant="featured"
        padding="lg"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-bold text-foreground text-lg">
            {project ? "Edit Project" : "Add Project"}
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
              htmlFor="proj-title"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Title
            </label>
            <input
              id="proj-title"
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
              data-ocid="project-title-input"
            />
          </div>
          <div>
            <label
              htmlFor="proj-desc"
              className="block text-sm font-body font-medium text-foreground mb-1.5"
            >
              Description
            </label>
            <textarea
              id="proj-desc"
              required
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none"
              data-ocid="project-desc-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="proj-cat"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Category
              </label>
              <select
                id="proj-cat"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="project-category-select"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="proj-year"
                className="block text-sm font-body font-medium text-foreground mb-1.5"
              >
                Year
              </label>
              <input
                id="proj-year"
                type="number"
                required
                min="2000"
                max="2100"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth"
                data-ocid="project-year-input"
              />
            </div>
          </div>
          <ImageUpload
            label="Poster Image (optional)"
            value={form.posterImage}
            onChange={(blob) => setForm({ ...form, posterImage: blob })}
            data-ocid="project-poster-upload"
          />
          <div className="flex gap-3 pt-1">
            <GoldButton
              type="submit"
              size="md"
              disabled={isPending}
              className="flex-1"
              data-ocid="project-save-btn"
            >
              {isPending ? (
                <LoadingSpinner size="sm" />
              ) : project ? (
                "Save Changes"
              ) : (
                "Add Project"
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
          Delete Project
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

export default function AdminProjects() {
  const { data: projects, isLoading } = useProjects();
  const del = useDeleteProject();
  const [modalOpen, setModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Project | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Project | undefined>();

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      toast.success("Project deleted");
      setDeleteTarget(undefined);
    } catch {
      toast.error("Failed to delete");
    }
  };

  const catLabel = (v: string) =>
    CATEGORIES.find((c) => c.value === v)?.label ?? v;

  return (
    <AdminLayout active="/admin/projects" title="Manage Projects">
      <div className="flex justify-between items-center mb-5">
        <p className="font-body text-sm text-muted-foreground">
          {projects?.length ?? 0} project
          {(projects?.length ?? 0) !== 1 ? "s" : ""}
        </p>
        <GoldButton
          type="button"
          size="sm"
          onClick={() => {
            setEditTarget(undefined);
            setModalOpen(true);
          }}
          data-ocid="add-project-btn"
        >
          <Plus size={15} /> Add Project
        </GoldButton>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <LoadingSpinner size="lg" label="Loading..." />
        </div>
      ) : !projects?.length ? (
        <GoldCard
          variant="dark"
          padding="lg"
          className="text-center"
          data-ocid="projects-empty"
        >
          <p className="font-display font-semibold text-foreground mb-2">
            No Projects Yet
          </p>
          <p className="font-body text-sm text-muted-foreground mb-4">
            Add your first project to showcase the club's service work.
          </p>
          <GoldButton
            type="button"
            size="sm"
            onClick={() => {
              setEditTarget(undefined);
              setModalOpen(true);
            }}
          >
            <Plus size={15} /> Add Project
          </GoldButton>
        </GoldCard>
      ) : (
        <div className="space-y-2.5" data-ocid="projects-list">
          {projects.map((p) => (
            <GoldCard
              key={p.id}
              variant="default"
              padding="sm"
              className="flex items-center gap-4"
              data-ocid={`project-row-${p.id}`}
            >
              {p.posterImage && (
                <img
                  src={p.posterImage.getDirectURL()}
                  alt={p.title}
                  className="w-14 h-10 object-cover rounded border border-primary/20 shrink-0"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-display font-semibold text-foreground text-sm truncate">
                  {p.title}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-0.5">
                  {catLabel(p.category)} · {p.year}
                </p>
              </div>
              <div className="flex gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditTarget(p);
                    setModalOpen(true);
                  }}
                  className="p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
                  aria-label="Edit"
                  data-ocid={`edit-project-${p.id}`}
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(p)}
                  className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label="Delete"
                  data-ocid={`delete-project-${p.id}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </GoldCard>
          ))}
        </div>
      )}

      {modalOpen && (
        <ProjectModal
          project={editTarget}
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
