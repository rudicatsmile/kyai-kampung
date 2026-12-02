import crypto from "node:crypto";
import path from "node:path";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { UPLOAD_LIMITS } from "@/lib/validations/admin";

export type UploadKind = "image" | "pdf" | "audio" | "icon";

export type ByteRange = { start: number; end: number };

const SUBDIR_BY_KIND: Record<UploadKind, string> = {
  image: "images",
  pdf: "materials",
  audio: "audio",
  icon: "icons",
};

export function getUploadRootDir(): string {
  return path.resolve(process.cwd(), process.env.UPLOAD_DIR || "./uploads");
}

export async function getUploadBucket(): Promise<R2Bucket | null> {
  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  const { env } = await getCloudflareContext({ async: true });
  return env.UPLOADS_BUCKET;
}

export function resolveSafeUploadKey(segments: string[]): string | null {
  if (
    segments.length === 0 ||
    segments.some(
      (segment) =>
        !segment ||
        segment === "." ||
        segment === ".." ||
        segment.includes("\0") ||
        segment.includes("/") ||
        segment.includes("\\")
    )
  ) {
    return null;
  }

  return segments.join("/");
}

export function parseByteRange(
  rangeHeader: string | null,
  totalSize: number
): ByteRange | null {
  if (!rangeHeader) {
    return null;
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
  if (!match || (!match[1] && !match[2]) || totalSize <= 0) {
    return null;
  }

  if (!match[1]) {
    const suffixLength = Number.parseInt(match[2], 10);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      return null;
    }
    return {
      start: Math.max(totalSize - suffixLength, 0),
      end: totalSize - 1,
    };
  }

  const start = Number.parseInt(match[1], 10);
  const end = match[2] ? Number.parseInt(match[2], 10) : totalSize - 1;
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end >= totalSize ||
    start > end
  ) {
    return null;
  }

  return { start, end };
}

function detectImageExt(buf: Buffer): ".jpg" | ".png" | ".webp" | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return ".jpg";
  }
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return ".png";
  }
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return ".webp";
  }
  return null;
}

function detectPdf(buf: Buffer): boolean {
  return buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-";
}

function detectIco(buf: Buffer): boolean {
  return (
    buf.length >= 6 &&
    buf[0] === 0x00 &&
    buf[1] === 0x00 &&
    buf[2] === 0x01 &&
    buf[3] === 0x00
  );
}

function detectIconExt(buf: Buffer): ".ico" | ".jpg" | ".png" | ".webp" | null {
  if (detectIco(buf)) {
    return ".ico";
  }
  return detectImageExt(buf);
}

function detectAudioExt(buf: Buffer): ".mp3" | ".m4a" | null {
  if (buf.length >= 8 && buf.subarray(4, 8).toString("ascii") === "ftyp") {
    return ".m4a";
  }
  if (buf.length >= 3 && buf.subarray(0, 3).toString("ascii") === "ID3") {
    return ".mp3";
  }
  if (buf.length >= 2 && buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0) {
    return ".mp3";
  }
  return null;
}

export function validateUploadBuffer(
  kind: UploadKind,
  buffer: Buffer,
  mimeType: string
): { ok: true; ext: string } | { ok: false; error: string } {
  if (buffer.length === 0) {
    return { ok: false, error: "Berkas kosong tidak dapat diunggah." };
  }

  if (kind === "image") {
    if (buffer.length > UPLOAD_LIMITS.imageMaxBytes) {
      return { ok: false, error: "Ukuran gambar maksimal 3 MB." };
    }
    const allowedMimes: readonly string[] = UPLOAD_LIMITS.imageMimeTypes;
    if (mimeType && !allowedMimes.includes(mimeType)) {
      return { ok: false, error: "Format gambar harus JPG, PNG, atau WebP." };
    }
    const ext = detectImageExt(buffer);
    if (!ext) {
      return { ok: false, error: "Isi berkas gambar tidak valid (harus JPG, PNG, atau WebP)." };
    }
    return { ok: true, ext };
  }

  if (kind === "icon") {
    if (buffer.length > UPLOAD_LIMITS.iconMaxBytes) {
      return { ok: false, error: "Ukuran favicon maksimal 2 MB." };
    }
    const allowedMimes: readonly string[] = UPLOAD_LIMITS.iconMimeTypes;
    if (mimeType && !allowedMimes.includes(mimeType)) {
      return {
        ok: false,
        error: "Format favicon harus ICO, PNG, JPG, atau WebP.",
      };
    }
    const ext = detectIconExt(buffer);
    if (!ext) {
      return {
        ok: false,
        error: "Isi berkas favicon tidak valid (harus ICO, PNG, JPG, atau WebP).",
      };
    }
    return { ok: true, ext };
  }

  if (kind === "pdf") {
    if (buffer.length > UPLOAD_LIMITS.pdfMaxBytes) {
      return { ok: false, error: "Ukuran berkas PDF maksimal 10 MB." };
    }
    const allowedMimes: readonly string[] = UPLOAD_LIMITS.pdfMimeTypes;
    if (mimeType && !allowedMimes.includes(mimeType)) {
      return { ok: false, error: "Format materi harus PDF." };
    }
    if (!detectPdf(buffer)) {
      return { ok: false, error: "Isi berkas PDF tidak valid." };
    }
    return { ok: true, ext: ".pdf" };
  }

  if (buffer.length > UPLOAD_LIMITS.audioMaxBytes) {
    return { ok: false, error: "Ukuran berkas audio maksimal 50 MB." };
  }
  const allowedMimes: readonly string[] = UPLOAD_LIMITS.audioMimeTypes;
  if (mimeType && !allowedMimes.includes(mimeType)) {
    return { ok: false, error: "Format audio harus MP3 atau M4A." };
  }
  const ext = detectAudioExt(buffer);
  if (!ext) {
    return { ok: false, error: "Isi berkas audio tidak valid (harus MP3 atau M4A)." };
  }
  return { ok: true, ext };
}

export async function saveUploadedFile(
  kind: UploadKind,
  file: File
): Promise<{ ok: true; path: string } | { ok: false; error: string }> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const check = validateUploadBuffer(kind, buffer, file.type);
  if (!check.ok) {
    return check;
  }

  const subdir = SUBDIR_BY_KIND[kind];
  const fileName = `${crypto.randomUUID()}${check.ext}`;
  const key = `${subdir}/${fileName}`;
  const bucket = await getUploadBucket();

  if (bucket) {
    await bucket.put(key, buffer, {
      httpMetadata: { contentType: file.type || "application/octet-stream" },
    });
  } else {
    const fs = await import("node:fs/promises");
    const targetDir = path.join(getUploadRootDir(), subdir);
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(path.join(targetDir, fileName), buffer);
  }

  return { ok: true, path: `/uploads/${subdir}/${fileName}` };
}

export function resolveSafeUploadPath(segments: string[]): string | null {
  if (segments.length === 0) return null;
  for (const seg of segments) {
    if (!seg || seg === "." || seg === ".." || seg.includes("\0") || seg.includes("\\")) {
      return null;
    }
  }
  const rootDir = getUploadRootDir();
  const resolved = path.resolve(rootDir, ...segments);
  const rootWithSep = rootDir.endsWith(path.sep) ? rootDir : `${rootDir}${path.sep}`;
  if (!resolved.startsWith(rootWithSep)) {
    return null;
  }
  return resolved;
}

export async function deleteUploadedFile(
  publicPath: string | null | undefined
): Promise<void> {
  if (!publicPath || !publicPath.startsWith("/uploads/")) {
    return;
  }
  const segments = publicPath
    .slice("/uploads/".length)
    .split("/")
    .filter(Boolean);
  const key = resolveSafeUploadKey(segments);
  if (!key) return;

  const bucket = await getUploadBucket();
  if (bucket) {
    await bucket.delete(key);
    return;
  }

  const resolved = resolveSafeUploadPath(segments);
  if (!resolved) return;

  const fs = await import("node:fs/promises");
  try {
    await fs.unlink(resolved);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error("Gagal menghapus berkas unggahan:", error);
    }
  }
}
