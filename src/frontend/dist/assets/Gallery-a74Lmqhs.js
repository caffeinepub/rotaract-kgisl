import { r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, X, u as ue } from "./index-Dq2lhLTs.js";
import { G as GoldButton } from "./GoldButton-AValg_ky.js";
import { b as useEvents, G as GoldCard, d as useGalleryByEvent, k as useDeleteGalleryPhoto, l as useAddGalleryPhoto } from "./useTeamMembers-D6iB4MU5.js";
import { I as ImageUpload } from "./ImageUpload-BKcycbA2.js";
import { A as AdminLayout, I as Image } from "./Dashboard-D_cc9rcM.js";
import { P as Plus, T as Trash2 } from "./trash-2-CrF8Ck_N.js";
function UploadModal({
  eventId,
  currentCount,
  onClose
}) {
  const [image, setImage] = reactExports.useState();
  const [caption, setCaption] = reactExports.useState("");
  const add = useAddGalleryPhoto();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      ue.error("Please select an image");
      return;
    }
    try {
      const input = {
        eventId,
        image,
        caption,
        displayOrder: currentCount + 1
      };
      await add.mutateAsync(input);
      ue.success("Photo uploaded");
      onClose();
    } catch {
      ue.error("Failed to upload photo");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "gallery-upload-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GoldCard, { variant: "featured", padding: "lg", className: "w-full max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg", children: "Upload Photo" }),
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ImageUpload,
            {
              label: "Photo",
              value: image,
              onChange: setImage,
              "data-ocid": "gallery-photo-upload"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "photo-caption",
                className: "block text-sm font-body font-medium text-foreground mb-1.5",
                children: "Caption (optional)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "photo-caption",
                type: "text",
                value: caption,
                onChange: (e) => setCaption(e.target.value),
                placeholder: "Brief description...",
                className: "w-full bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-smooth",
                "data-ocid": "photo-caption-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GoldButton,
              {
                type: "submit",
                size: "md",
                disabled: add.isPending || !image,
                className: "flex-1",
                "data-ocid": "photo-upload-btn",
                children: add.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }) : "Upload Photo"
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
  onConfirm,
  onCancel
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm",
      "data-ocid": "delete-confirm-modal",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GoldCard, { variant: "featured", padding: "lg", className: "w-full max-w-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-2", children: "Delete Photo" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-5", children: "Delete this photo? This cannot be undone." }),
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
function PhotoGrid({ eventId }) {
  const { data: photos, isLoading } = useGalleryByEvent(eventId);
  const del = useDeleteGalleryPhoto();
  const [uploadOpen, setUploadOpen] = reactExports.useState(false);
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await del.mutateAsync(deleteTarget.id);
      ue.success("Photo deleted");
      setDeleteTarget(void 0);
    } catch {
      ue.error("Failed to delete");
    }
  };
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-32", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
        (photos == null ? void 0 : photos.length) ?? 0,
        " photo",
        ((photos == null ? void 0 : photos.length) ?? 0) !== 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GoldButton,
        {
          type: "button",
          size: "sm",
          onClick: () => setUploadOpen(true),
          "data-ocid": "upload-photo-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            " Upload Photo"
          ]
        }
      )
    ] }),
    !(photos == null ? void 0 : photos.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "gallery-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 28, className: "text-primary/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-2", children: "No Photos Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground mb-4", children: "Upload the first photo for this event." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GoldButton,
            {
              type: "button",
              size: "sm",
              onClick: () => setUploadOpen(true),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
                " Upload Photo"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",
        "data-ocid": "gallery-grid",
        children: photos.map((photo) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative group rounded-lg overflow-hidden border border-primary/20 bg-card aspect-square",
            "data-ocid": `gallery-photo-${photo.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: photo.image.getDirectURL(),
                  alt: photo.caption || "Gallery photo",
                  className: "w-full h-full object-cover"
                }
              ),
              photo.caption && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 bg-background/80 px-2 py-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-body text-foreground truncate", children: photo.caption }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setDeleteTarget(photo),
                  className: "absolute top-2 right-2 p-1.5 rounded bg-background/80 text-destructive opacity-0 group-hover:opacity-100 transition-smooth hover:bg-destructive hover:text-destructive-foreground",
                  "aria-label": "Delete photo",
                  "data-ocid": `delete-photo-${photo.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              )
            ]
          },
          photo.id
        ))
      }
    ),
    uploadOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UploadModal,
      {
        eventId,
        currentCount: (photos == null ? void 0 : photos.length) ?? 0,
        onClose: () => setUploadOpen(false)
      }
    ),
    deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DeleteConfirm,
      {
        onConfirm: handleDelete,
        onCancel: () => setDeleteTarget(void 0)
      }
    )
  ] });
}
function AdminGallery() {
  const { data: events, isLoading: evLoading } = useEvents();
  const [selectedEventId, setSelectedEventId] = reactExports.useState();
  const selectedEvent = events == null ? void 0 : events.find((e) => e.id === selectedEventId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { active: "/admin/gallery", title: "Manage Gallery", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "event-selector",
          className: "block text-sm font-body font-medium text-foreground mb-2",
          children: "Select Event"
        }
      ),
      evLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground font-body", children: "Loading events..." })
      ] }) : !(events == null ? void 0 : events.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        GoldCard,
        {
          variant: "dark",
          padding: "md",
          className: "text-center",
          "data-ocid": "no-events-warning",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-sm text-muted-foreground", children: [
            "No events found.",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/admin/events", className: "text-primary hover:underline", children: "Create an event first" }),
            " ",
            "to manage its gallery."
          ] })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "event-selector",
          value: selectedEventId ?? "",
          onChange: (e) => setSelectedEventId(
            e.target.value ? Number(e.target.value) : void 0
          ),
          className: "w-full max-w-sm bg-secondary border border-primary/30 rounded-md px-3 py-2 text-sm font-body text-foreground focus:outline-none focus:border-primary transition-smooth",
          "data-ocid": "event-selector",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "— Choose an event —" }),
            events.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ev.id, children: ev.title }, ev.id))
          ]
        }
      )
    ] }),
    selectedEventId && selectedEvent ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-5 pb-4 border-b border-primary/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary", children: selectedEvent.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body text-sm text-muted-foreground", children: [
          "· ",
          selectedEvent.date
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoGrid, { eventId: selectedEventId })
    ] }) : (events == null ? void 0 : events.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      GoldCard,
      {
        variant: "dark",
        padding: "lg",
        className: "text-center",
        "data-ocid": "gallery-select-event",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 36, className: "text-primary/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground mb-1", children: "Select an Event" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground", children: "Choose an event above to manage its photos." })
        ]
      }
    ) : null
  ] });
}
export {
  AdminGallery as default
};
