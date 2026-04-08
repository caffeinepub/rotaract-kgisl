import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as LoadingSpinner, X, a as cn } from "./index-Dq2lhLTs.js";
import { E as ExternalBlob } from "./useTeamMembers-D6iB4MU5.js";
import { I as Image } from "./Dashboard-D_cc9rcM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3v12", key: "1x0j5s" }],
  ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
];
const Upload = createLucideIcon("upload", __iconNode);
function ImageUpload({
  value,
  onChange,
  className,
  label = "Upload Image",
  accept = "image/*",
  "data-ocid": dataOcid
}) {
  const [isDragging, setIsDragging] = reactExports.useState(false);
  const [isUploading, setIsUploading] = reactExports.useState(false);
  const [progress, setProgress] = reactExports.useState(0);
  const inputRef = reactExports.useRef(null);
  const handleFile = async (file) => {
    setIsUploading(true);
    setProgress(0);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) => {
        setProgress(pct);
      });
      onChange(blob);
    } finally {
      setIsUploading(false);
      setProgress(0);
    }
  };
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };
  const handleInputChange = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (file) handleFile(file);
  };
  const handleClear = (e) => {
    e.stopPropagation();
    onChange(void 0);
    if (inputRef.current) inputRef.current.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("w-full", className), "data-ocid": dataOcid, children: [
    label && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-body font-medium text-foreground mb-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        onDragOver: (e) => {
          e.preventDefault();
          setIsDragging(true);
        },
        onDragLeave: () => setIsDragging(false),
        onDrop: handleDrop,
        className: cn(
          "relative border-2 border-dashed rounded-lg transition-smooth min-h-[120px] flex items-center justify-center overflow-hidden",
          isDragging ? "border-primary bg-primary/10" : "border-primary/30 hover:border-primary/60 bg-muted/20"
        ),
        children: isUploading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-full bg-primary rounded-full transition-all duration-300",
              style: { width: `${progress}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            progress,
            "%"
          ] })
        ] }) : value ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: value.getDirectURL(),
              alt: "Uploaded",
              className: "w-full max-h-48 object-cover rounded"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleClear,
              className: "absolute top-2 right-2 bg-secondary border border-primary/40 text-primary rounded-full p-1 hover:bg-primary hover:text-primary-foreground transition-smooth",
              "aria-label": "Remove image",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center gap-3 p-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              var _a;
              return !isUploading && ((_a = inputRef.current) == null ? void 0 : _a.click());
            },
            className: "flex flex-col items-center gap-3 cursor-pointer bg-transparent border-0 p-0",
            "aria-label": label,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-full bg-primary/10 border border-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 24, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body font-medium text-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { size: 14, className: "inline mr-1.5" }),
                  label
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Drag & drop or click to browse" })
              ] })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        ref: inputRef,
        type: "file",
        accept,
        className: "hidden",
        onChange: handleInputChange
      }
    )
  ] });
}
export {
  ImageUpload as I
};
