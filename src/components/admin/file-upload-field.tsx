"use client";

import * as React from "react";
import Image from "next/image";
import { FileText, Headphones, Loader2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UPLOAD_LIMITS } from "@/lib/validations/admin";

interface FileUploadFieldProps {
  kind: "image" | "audio" | "pdf" | "icon";
  label: string;
  value: string;
  onChange: (nextPath: string) => void;
  helpText?: string;
  previewVariant?: "cover" | "contain";
}

export function FileUploadField({
  kind,
  label,
  value,
  onChange,
  helpText,
  previewVariant = "cover",
}: FileUploadFieldProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [fileError, setFileError] = React.useState<string | null>(null);
  const [isUploading, setIsUploading] = React.useState(false);

  const accept =
    kind === "image"
      ? ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
      : kind === "icon"
        ? ".ico,.png,.webp,.jpg,.jpeg,image/x-icon,image/vnd.microsoft.icon,image/png,image/webp,image/jpeg"
        : kind === "pdf"
          ? ".pdf,application/pdf"
          : ".mp3,.m4a,audio/mpeg,audio/mp4,audio/x-m4a";

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFileError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const maxBytes =
      kind === "image"
        ? UPLOAD_LIMITS.imageMaxBytes
        : kind === "icon"
          ? UPLOAD_LIMITS.iconMaxBytes
          : kind === "pdf"
            ? UPLOAD_LIMITS.pdfMaxBytes
            : UPLOAD_LIMITS.audioMaxBytes;

    const maxMb = Math.round(maxBytes / (1024 * 1024));

    if (file.size > maxBytes) {
      setFileError(`Ukuran berkas melebihi batas maksimal ${maxMb} MB.`);
      event.target.value = "";
      return;
    }

    const allowedMimes: readonly string[] =
      kind === "image"
        ? UPLOAD_LIMITS.imageMimeTypes
        : kind === "icon"
          ? UPLOAD_LIMITS.iconMimeTypes
          : kind === "pdf"
            ? UPLOAD_LIMITS.pdfMimeTypes
            : UPLOAD_LIMITS.audioMimeTypes;

    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const validExt =
      (kind === "image" && ["jpg", "jpeg", "png", "webp"].includes(ext)) ||
      (kind === "icon" && ["ico", "jpg", "jpeg", "png", "webp"].includes(ext)) ||
      (kind === "pdf" && ext === "pdf") ||
      (kind === "audio" && ["mp3", "m4a"].includes(ext));

    if (!allowedMimes.includes(file.type) && !validExt) {
      setFileError("Format berkas tidak sesuai ketentuan.");
      event.target.value = "";
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("kind", kind);
      formData.append("file", file);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as {
        ok: boolean;
        path?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.path) {
        setFileError(payload.error ?? "Gagal mengunggah berkas ke server.");
        event.target.value = "";
        return;
      }

      onChange(payload.path);
    } catch {
      setFileError("Terjadi kendala saat mengunggah berkas.");
      event.target.value = "";
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          ref={inputRef}
          type="file"
          accept={accept}
          aria-label={label}
          onChange={handleFileChange}
          disabled={isUploading}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
        >
          {isUploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Mengunggah...</span>
            </>
          ) : (
            <>
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{value ? "Ganti Berkas" : "Pilih Berkas"}</span>
            </>
          )}
        </Button>

        {value ? (
          <Button
            type="button"
            variant="ghost"
            disabled={isUploading}
            onClick={() => {
              onChange("");
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>Hapus Berkas</span>
          </Button>
        ) : null}
      </div>

      {helpText ? (
        <p className="text-xs text-muted-foreground">{helpText}</p>
      ) : null}

      {fileError ? (
        <p role="alert" aria-live="polite" className="text-sm text-destructive">
          {fileError}
        </p>
      ) : null}

      {value && kind === "image" ? (
        <div
          className={
            previewVariant === "contain"
              ? "relative h-24 w-56 overflow-hidden rounded-lg border bg-background p-3"
              : "relative aspect-video w-full max-w-xs overflow-hidden rounded-lg border bg-secondary"
          }
        >
          <Image
            src={value}
            alt="Pratinjau gambar unggahan"
            fill
            unoptimized
            className={
              previewVariant === "contain" ? "object-contain p-2" : "object-cover"
            }
          />
        </div>
      ) : null}

      {value && kind === "icon" ? (
        <div className="flex items-center gap-3 rounded-lg border bg-background p-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border bg-secondary/40">
            <Image
              src={value}
              alt="Pratinjau ikon favicon"
              fill
              unoptimized
              className="object-contain p-1"
            />
          </div>
          <span className="truncate text-xs text-muted-foreground">{value}</span>
        </div>
      ) : null}

      {value && kind === "audio" ? (
        <div className="flex items-center gap-2 rounded-md border bg-secondary/40 px-3 py-2 text-sm">
          <Headphones className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="truncate">{value}</span>
        </div>
      ) : null}

      {value && kind === "pdf" ? (
        <div className="flex items-center gap-2 rounded-md border bg-secondary/40 px-3 py-2 text-sm">
          <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="truncate">{value}</span>
        </div>
      ) : null}
    </div>
  );
}
