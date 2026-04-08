import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, u as ue, X } from "./index-Dq2lhLTs.js";
import { G as GoldButton } from "./GoldButton-AValg_ky.js";
import { b as useEvents, h as useDeleteEvent, G as GoldCard, C as Calendar, i as useAddEvent, j as useUpdateEvent } from "./useTeamMembers-D6iB4MU5.js";
import { A as AdminLayout } from "./Dashboard-D_cc9rcM.js";
import { P as Plus, T as Trash2 } from "./trash-2-CrF8Ck_N.js";
import { P as Pencil } from "./pencil-ib-pamAC.js";
function EventModal({
  event,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    event ? { title: event.title, date: event.date, description: event.description } : { title: "", date: "", description: "" }
  );
  const add = useAddEvent();
  const update = useUpdateEvent();
  const isPending = add.isPending || update.isPending;
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (event) {
        await update.mutateAsync({ ...form, id: event.id });
        ue.success("Event updated");
      } else {
        await add.mutateAsync(form);
        ue.success("Event added");
      }
      onClose();
    } catch {
      ue.error("Failed to save event");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "event-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GoldCard, { variant: "featured", padding: "lg", className: "w-full max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: event ? "Edit Event" : "Add Event" }),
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
                htmlFor: "ev-title",
                className: "block text-sm font-body font-medium text-foreground mb-1.5",
                children: "Title"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ev-title",
                type: "text",
                required: true,
                value: form.title,
                onChange: (e) => setForm({ ...form, title: e.target.value }),
                className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                "data-ocid": "event-title-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "ev-date",
                className: "block text-sm font-body font-medium text-foreground mb-1.5",
                children: "Date"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "ev-date",
                type: "date",
                required: true,
                value: form.date,
                onChange: (e) => setForm({ ...form, date: e.target.value }),
                className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
                "data-ocid": "event-date-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "ev-desc",
                className: "block text-sm font-body font-medium text-foreground mb-1.5",
                children: "Description"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "ev-desc",
                required: true,
                rows: 3,
                value: form.description,
                onChange: (e) => setForm({ ...form, description: e.target.value }),
                className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth resize-none",
                "data-ocid": "event-desc-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GoldButton,
              {
                type: "submit",
                size: "md",
                disabled: isPending,
                className: "flex-1",
                "data-ocid": "event-save-btn",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : event ? "Save Changes" : "Add Event"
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
      ] })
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
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: "Delete Event" }),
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
function AdminEvents() {
  const { data: events, isLoading } = useEvents();
  const del = useDeleteEvent();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      ue.success("Event deleted");
      setDeleteTarget(void 0);
    } catch {
      ue.error("Failed to delete");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { active: "/admin/events", title: "Manage Events", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
        (events == null ? void 0 : events.length) ?? 0,
        " event",
        ((events == null ? void 0 : events.length) ?? 0) !== 1 ? "s" : ""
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
          "data-ocid": "add-event-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            " Add Event"
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg", label: "Loading..." }) }) : !(events == null ? void 0 : events.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "events-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 28, className: "text-primary/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "No Events Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-4", children: "Create your first event to start building the gallery." }),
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
                " Add Event"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", "data-ocid": "events-list", children: events.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "default",
        padding: "sm",
        className: "flex items-center gap-4",
        "data-ocid": `event-row-${ev.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-md bg-primary/10 border border-primary/20 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 15, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: ev.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground mt-0.5", children: ev.date })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  setEditTarget(ev);
                  setModalOpen(true);
                },
                className: "p-2 rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth",
                "aria-label": "Edit",
                "data-ocid": `edit-event-${ev.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDeleteTarget(ev),
                className: "p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                "aria-label": "Delete",
                "data-ocid": `delete-event-${ev.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14 })
              }
            )
          ] })
        ]
      },
      ev.id
    )) }),
    modalOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EventModal,
      {
        event: editTarget,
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
  AdminEvents as default
};
