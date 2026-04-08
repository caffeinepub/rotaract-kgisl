import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, u as ue, X } from "./index-Dq2lhLTs.js";
import { G as GoldButton } from "./GoldButton-AValg_ky.js";
import { c as useAwards, p as useDeleteAward, G as GoldCard, q as useAddAward, r as useUpdateAward } from "./useTeamMembers-D6iB4MU5.js";
import { I as ImageUpload } from "./ImageUpload-BKcycbA2.js";
import { A as AdminLayout, T as Trophy } from "./Dashboard-D_cc9rcM.js";
import { P as Plus, T as Trash2 } from "./trash-2-CrF8Ck_N.js";
import { P as Pencil } from "./pencil-ib-pamAC.js";
function AwardModal({
  award,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    award ? {
      recipientName: award.recipientName,
      title: award.title,
      description: award.description,
      badgeImage: award.badgeImage,
      year: award.year
    } : {
      recipientName: "",
      title: "",
      description: "",
      badgeImage: void 0,
      year: (/* @__PURE__ */ new Date()).getFullYear().toString()
    }
  );
  const add = useAddAward();
  const update = useUpdateAward();
  const isPending = add.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (award) {
        await update.mutateAsync({ ...form, id: award.id });
        ue.success("Award updated");
      } else {
        await add.mutateAsync(form);
        ue.success("Award added");
      }
      onClose();
    } catch {
      ue.error("Failed to save award");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "award-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GoldCard,
        {
          variant: "featured",
          padding: "lg",
          className: "w-full max-w-lg max-h-[90vh] overflow-y-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: award ? "Edit Award" : "Add Award" }),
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
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "aw-recipient",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Recipient Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "aw-recipient",
                      type: "text",
                      required: true,
                      value: form.recipientName,
                      onChange: (e) => setForm({ ...form, recipientName: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "award-recipient-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "aw-year",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Year"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "aw-year",
                      type: "number",
                      required: true,
                      min: "2000",
                      max: "2100",
                      value: form.year,
                      onChange: (e) => setForm({ ...form, year: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "award-year-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "aw-title",
                    className: "block text-sm font-body font-medium text-foreground mb-1.5",
                    children: "Award Title"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "aw-title",
                    type: "text",
                    required: true,
                    value: form.title,
                    onChange: (e) => setForm({ ...form, title: e.target.value }),
                    className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                    "data-ocid": "award-title-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "aw-desc",
                    className: "block text-sm font-body font-medium text-foreground mb-1.5",
                    children: "Description"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "aw-desc",
                    rows: 3,
                    value: form.description,
                    onChange: (e) => setForm({ ...form, description: e.target.value }),
                    className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none",
                    "data-ocid": "award-desc-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ImageUpload,
                {
                  label: "Badge Image (optional)",
                  value: form.badgeImage,
                  onChange: (blob) => setForm({ ...form, badgeImage: blob }),
                  "data-ocid": "award-badge-upload"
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
                    "data-ocid": "award-save-btn",
                    children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : award ? "Save Changes" : "Add Award"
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: "Delete Award" }),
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
function AdminAwards() {
  const { data: awards, isLoading } = useAwards();
  const del = useDeleteAward();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      ue.success("Award deleted");
      setDeleteTarget(void 0);
    } catch {
      ue.error("Failed to delete");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { active: "/admin/awards", title: "Manage Awards", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
        (awards == null ? void 0 : awards.length) ?? 0,
        " award",
        ((awards == null ? void 0 : awards.length) ?? 0) !== 1 ? "s" : ""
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
          "data-ocid": "add-award-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            " Add Award"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading..." }) }) : !(awards == null ? void 0 : awards.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "awards-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 28, className: "text-primary/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "No Awards Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-4", children: "Record achievements and recognitions for club members." }),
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
                " Add Award"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "awards-list", children: awards.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "default",
        padding: "sm",
        className: "flex items-center gap-4",
        "data-ocid": `award-row-${a.id}`,
        children: [
          a.badgeImage ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: a.badgeImage.getDirectURL(),
              alt: a.title,
              className: "w-12 h-12 rounded object-cover border border-primary/30 shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 18, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: a.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: [
              a.recipientName,
              " · ",
              a.year
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setEditTarget(a);
                  setModalOpen(true);
                },
                className: "p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth",
                "aria-label": "Edit",
                "data-ocid": `edit-award-${a.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDeleteTarget(a),
                className: "p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                "aria-label": "Delete",
                "data-ocid": `delete-award-${a.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
              }
            )
          ] })
        ]
      },
      a.id
    )) }),
    modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AwardModal,
      {
        award: editTarget,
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
  AdminAwards as default
};
