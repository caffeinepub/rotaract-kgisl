import { ExternalBlob } from "@/backend";
import { cn } from "@/lib/utils";
import { Image, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { LoadingSpinner } from "./LoadingSpinner";

interface ImageUploadProps {
  value?: ExternalBlob;
  onChange: (blob: ExternalBlob | undefined) => void;
  className?: string;
  label?: string;
  accept?: string;
  "data-ocid"?: string;
}

export function ImageUpload({
  value,
  onChange,
  className,
  label = "Upload Image",
  accept = "image/*",
  "data-ocid": dataOcid,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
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

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(undefined);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className={cn("w-full", className)} data-ocid={dataOcid}>
      {label && (
        <p className="text-sm font-body font-medium text-foreground mb-2">
          {label}
        </p>
      )}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-smooth min-h-[120px] flex items-center justify-center overflow-hidden",
          isDragging
            ? "border-primary bg-primary/10"
            : "border-primary/30 hover:border-primary/60 bg-muted/20",
        )}
      >
        {isUploading ? (
          <div className="flex flex-col items-center gap-3 p-6">
            <LoadingSpinner size="md" />
            <div className="w-32 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">{progress}%</p>
          </div>
        ) : value ? (
          <div className="relative w-full">
            <img
              src={value.getDirectURL()}
              alt="Uploaded"
              className="w-full max-h-48 object-cover rounded"
            />
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-2 right-2 bg-secondary border border-primary/40 text-primary rounded-full p-1 hover:bg-primary hover:text-primary-foreground transition-smooth"
              aria-label="Remove image"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 p-6 text-center">
            <button
              type="button"
              onClick={() => !isUploading && inputRef.current?.click()}
              className="flex flex-col items-center gap-3 cursor-pointer bg-transparent border-0 p-0"
              aria-label={label}
            >
              <div className="p-3 rounded-full bg-primary/10 border border-primary/30">
                <Image size={24} className="text-primary" />
              </div>
              <div>
                <p className="text-sm font-body font-medium text-foreground">
                  <Upload size={14} className="inline mr-1.5" />
                  {label}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Drag & drop or click to browse
                </p>
              </div>
            </button>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleInputChange}
      />
    </div>
  );
}
