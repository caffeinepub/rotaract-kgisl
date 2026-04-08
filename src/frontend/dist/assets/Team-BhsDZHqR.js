import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, u as ue, X } from "./index-Dq2lhLTs.js";
import { G as GoldButton } from "./GoldButton-AValg_ky.js";
import { a as useTeamMembers, m as useDeleteTeamMember, G as GoldCard, U as Users, n as useAddTeamMember, o as useUpdateTeamMember } from "./useTeamMembers-D6iB4MU5.js";
import { I as ImageUpload } from "./ImageUpload-BKcycbA2.js";
import { A as AdminLayout } from "./Dashboard-D_cc9rcM.js";
import { P as Plus, T as Trash2 } from "./trash-2-CrF8Ck_N.js";
import { P as Pencil } from "./pencil-ib-pamAC.js";
function TeamModal({
  member,
  nextOrder,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    member ? {
      name: member.name,
      position: member.position,
      bio: member.bio,
      photo: member.photo,
      displayOrder: member.displayOrder,
      isCharterMember: member.isCharterMember
    } : {
      name: "",
      position: "",
      bio: "",
      photo: void 0,
      displayOrder: nextOrder,
      isCharterMember: false
    }
  );
  const add = useAddTeamMember();
  const update = useUpdateTeamMember();
  const isPending = add.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (member) {
        await update.mutateAsync({
          ...form,
          id: member.id
        });
        ue.success("Member updated");
      } else {
        await add.mutateAsync(form);
        ue.success("Member added");
      }
      onClose();
    } catch {
      ue.error("Failed to save");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "team-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GoldCard,
        {
          variant: "featured",
          padding: "lg",
          className: "w-full max-w-lg max-h-[90vh] overflow-y-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: member ? "Edit Member" : "Add Team Member" }),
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
                      htmlFor: "mem-name",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Full Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "mem-name",
                      type: "text",
                      required: true,
                      value: form.name,
                      onChange: (e) => setForm({ ...form, name: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "member-name-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "mem-pos",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Position"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "mem-pos",
                      type: "text",
                      required: true,
                      value: form.position,
                      onChange: (e) => setForm({ ...form, position: e.target.value }),
                      className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "member-position-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "mem-bio",
                    className: "block text-sm font-body font-medium text-foreground mb-1.5",
                    children: "Bio"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "mem-bio",
                    rows: 3,
                    value: form.bio,
                    onChange: (e) => setForm({ ...form, bio: e.target.value }),
                    className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none",
                    "data-ocid": "member-bio-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "mem-order",
                      className: "block text-sm font-body font-medium text-foreground mb-1.5",
                      children: "Display Order"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "mem-order",
                      type: "number",
                      required: true,
                      min: "1",
                      value: form.displayOrder,
                      onChange: (e) => setForm({ ...form, displayOrder: Number(e.target.value) }),
                      className: "w-24 bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                      "data-ocid": "member-order-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "mem-charter",
                      type: "checkbox",
                      checked: form.isCharterMember,
                      onChange: (e) => setForm({ ...form, isCharterMember: e.target.checked }),
                      className: "w-4 h-4 accent-primary rounded",
                      "data-ocid": "member-charter-checkbox"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "mem-charter",
                      className: "text-sm font-body text-foreground cursor-pointer",
                      children: "Charter Member"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ImageUpload,
                {
                  label: "Photo (optional)",
                  value: form.photo,
                  onChange: (blob) => setForm({ ...form, photo: blob }),
                  "data-ocid": "member-photo-upload"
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
                    "data-ocid": "member-save-btn",
                    children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : member ? "Save Changes" : "Add Member"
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: "Remove Member" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground mb-5", children: [
          "Remove ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: label }),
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
              children: "Remove"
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
function AdminTeam() {
  const { data: members, isLoading } = useTeamMembers();
  const del = useDeleteTeamMember();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      ue.success("Member removed");
      setDeleteTarget(void 0);
    } catch {
      ue.error("Failed to remove");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { active: "/admin/team", title: "Manage Team", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
        (members == null ? void 0 : members.length) ?? 0,
        " member",
        ((members == null ? void 0 : members.length) ?? 0) !== 1 ? "s" : ""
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
          "data-ocid": "add-member-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            " Add Member"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading..." }) }) : !(members == null ? void 0 : members.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "team-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 28, className: "text-primary/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "No Team Members Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-4", children: "Add your board members and leadership team." }),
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
                " Add Member"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "team-list", children: members.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "default",
        padding: "sm",
        className: "flex items-center gap-4",
        "data-ocid": `member-row-${m.id}`,
        children: [
          m.photo ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: m.photo.getDirectURL(),
              alt: m.name,
              className: "w-11 h-11 rounded-full object-cover border-2 border-primary/30 shrink-0"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-full border-2 border-primary/30 bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-sm", children: m.name.charAt(0) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: m.name }),
              m.isCharterMember && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-body bg-primary/20 text-primary border border-primary/30 shrink-0", children: "Charter" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: [
              m.position,
              " · #",
              m.displayOrder
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setEditTarget(m);
                  setModalOpen(true);
                },
                className: "p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth",
                "aria-label": "Edit",
                "data-ocid": `edit-member-${m.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDeleteTarget(m),
                className: "p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                "aria-label": "Remove",
                "data-ocid": `delete-member-${m.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
              }
            )
          ] })
        ]
      },
      m.id
    )) }),
    modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      TeamModal,
      {
        member: editTarget,
        nextOrder: ((members == null ? void 0 : members.length) ?? 0) + 1,
        onClose: () => {
          setModalOpen(false);
          setEditTarget(void 0);
        }
      }
    ),
    deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirm,
      {
        label: deleteTarget.name,
        onConfirm: handleDelete,
        onCancel: () => setDeleteTarget(void 0)
      }
    )
  ] });
}
export {
  AdminTeam as default
};
