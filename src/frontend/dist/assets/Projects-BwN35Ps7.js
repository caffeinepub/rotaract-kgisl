import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, u as ue, X } from "./index-Dq2lhLTs.js";
import { G as GoldButton } from "./GoldButton-AValg_ky.js";
import { u as useProjects, e as useDeleteProject, G as GoldCard, f as useAddProject, g as useUpdateProject } from "./useTeamMembers-D6iB4MU5.js";
import { I as ImageUpload } from "./ImageUpload-BKcycbA2.js";
import { A as AdminLayout } from "./Dashboard-D_cc9rcM.js";
import { P as Plus, T as Trash2 } from "./trash-2-CrF8Ck_N.js";
import { P as Pencil } from "./pencil-ib-pamAC.js";
const CATEGORIES = [
  { value: "community", label: "Community Service" },
  { value: "health", label: "Health" },
  { value: "education", label: "Education" },
  { value: "environment", label: "Environment" },
  { value: "professionalDevelopment", label: "Professional Development" }
];
function ProjectModal({
  project,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    project ? {
      title: project.title,
      description: project.description,
      category: project.category,
      year: project.year,
      posterImage: project.posterImage
    } : {
      title: "",
      description: "",
      category: "community",
      year: (/* @__PURE__ */ new Date()).getFullYear().toString(),
      posterImage: void 0
    }
  );
  const add = useAddProject();
  const update = useUpdateProject();
  const isPending = add.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (project) {
        await update.mutateAsync({
          ...form,
          id: project.id
        });
        ue.success("Project updated");
      } else {
        await add.mutateAsync(form);
        ue.success("Project added");
      }
      onClose();
    } catch {
      ue.error("Failed to save project");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "project-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GoldCard,
        {
          variant: "featured",
          padding: "lg",
          className: "w-full max-w-lg max-h-[90vh] overflow-y-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: project ? "Edit Project" : "Add Project" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "aria-label": "Close",
                  className: "text-muted-foreground hover:text-foreground transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "proj-title",
                    className: "block text-sm font-body font-medium text-foreground mb-1.5",
                    children: "Title"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "proj-title",
                    type: "text",
                    required: true,
                    value: form.title,
                    onChange: (e) => setForm({ ...form, title: e.target.value }),
                    className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                    "data-ocid": "project-title-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "proj-desc",
                    className: "block text-sm font-body font-medium text-foreground mb-1.5",
                    children: "Description"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "proj-desc",
                    required: true,
                    rows: 3,
                    value: form.description,
                    onChange: (e) => setForm({ ...form, description: e.target.value }),
                    className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none",
                    "data-ocid": "project-desc-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "proj-cat",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Category"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      id: "proj-cat",
                      value: form.category,
                      onChange: (e) => setForm({ ...form, category: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "project-category-select",
                      children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.value, children: c.label }, c.value))
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "proj-year",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Year"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "proj-year",
                      type: "number",
                      required: true,
                      min: "2000",
                      max: "2100",
                      value: form.year,
                      onChange: (e) => setForm({ ...form, year: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "project-year-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ImageUpload,
                {
                  label: "Poster Image (optional)",
                  value: form.posterImage,
                  onChange: (blob) => setForm({ ...form, posterImage: blob }),
                  "data-ocid": "project-poster-upload"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GoldButton,
                  {
                    type: "submit",
                    size: "md",
                    disabled: isPending,
                    className: "flex-1",
                    "data-ocid": "project-save-btn",
                    children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : project ? "Save Changes" : "Add Project"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GoldButton,
                  {
                    type: "button",
                    variant: "outline",
                    size: "md",
                    onClick: onClose,
                    children: "Cancel"
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
function DeleteConfirm({
  label,
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "delete-confirm-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GoldCard, { variant: "featured", padding: "lg", className: "w-full max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: "Delete Project" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground mb-5", children: [
          "Delete ",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
            '"',
            label,
            '"'
          ] }),
          "? This cannot be undone."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoldButton,
            {
              type: "button",
              variant: "destructive",
              size: "md",
              onClick: onConfirm,
              className: "flex-1",
              "data-ocid": "delete-confirm-btn",
              children: "Delete"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GoldButton,
            {
              type: "button",
              variant: "outline",
              size: "md",
              onClick: onCancel,
              className: "flex-1",
              children: "Cancel"
            }
          )
        ] })
      ] })
    }
  );
}
function AdminProjects() {
  const { data: projects, isLoading } = useProjects();
  const del = useDeleteProject();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      ue.success("Project deleted");
      setDeleteTarget(void 0);
    } catch {
      ue.error("Failed to delete");
    }
  };
  const catLabel = (v) => {
    var _a;
    return ((_a = CATEGORIES.find((c) => c.value === v)) == null ? void 0 : _a.label) ?? v;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { active: "/admin/projects", title: "Manage Projects", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
        (projects == null ? void 0 : projects.length) ?? 0,
        " project",
        ((projects == null ? void 0 : projects.length) ?? 0) !== 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GoldButton,
        {
          type: "button",
          size: "sm",
          onClick: () => {
            setEditTarget(void 0);
            setModalOpen(true);
          },
          "data-ocid": "add-project-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            " Add Project"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading..." }) }) : !(projects == null ? void 0 : projects.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "projects-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "No Projects Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-4", children: "Add your first project to showcase the club's service work." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GoldButton,
            {
              type: "button",
              size: "sm",
              onClick: () => {
                setEditTarget(void 0);
                setModalOpen(true);
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
                " Add Project"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "projects-list", children: projects.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "default",
        padding: "sm",
        className: "flex items-center gap-4",
        "data-ocid": `project-row-${p.id}`,
        children: [
          p.posterImage && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: p.posterImage.getDirectURL(),
              alt: p.title,
              className: "w-14 h-10 object-cover rounded border border-primary/20 shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: p.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: [
              catLabel(p.category),
              " · ",
              p.year
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setEditTarget(p);
                  setModalOpen(true);
                },
                className: "p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth",
                "aria-label": "Edit",
                "data-ocid": `edit-project-${p.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDeleteTarget(p),
                className: "p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                "aria-label": "Delete",
                "data-ocid": `delete-project-${p.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
              }
            )
          ] })
        ]
      },
      p.id
    )) }),
    modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ProjectModal,
      {
        project: editTarget,
        onClose: () => {
          setModalOpen(false);
          setEditTarget(void 0);
        }
      }
    ),
    deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirm,
      {
        label: deleteTarget.title,
        onConfirm: handleDelete,
        onCancel: () => setDeleteTarget(void 0)
      }
    )
  ] });
}
export {
  AdminProjects as default
};
