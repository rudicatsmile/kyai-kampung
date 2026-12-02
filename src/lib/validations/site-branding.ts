import { z } from "zod";

const FAVICON_MIME_BY_EXT: Record<string, string> = {
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

export function getFaviconMimeType(filePath: string): string {
  const lower = filePath.toLowerCase();
  const ext = Object.keys(FAVICON_MIME_BY_EXT).find((suffix) =>
    lower.endsWith(suffix)
  );
  return ext ? FAVICON_MIME_BY_EXT[ext] : "image/png";
}

export function isRasterManifestIcon(filePath?: string | null): boolean {
  if (!filePath) return false;
  const lower = filePath.toLowerCase();
  return (
    lower.endsWith(".png") ||
    lower.endsWith(".webp") ||
    lower.endsWith(".jpg") ||
    lower.endsWith(".jpeg")
  );
}

export const siteBrandingSchema = z.object({
  logoPath: z
    .string()
    .trim()
    .max(255, "Path logo terlalu panjang.")
    .optional()
    .or(z.literal("")),
  logoAlt: z
    .string()
    .trim()
    .min(2, "Teks alternatif logo minimal 2 karakter.")
    .max(160, "Teks alternatif logo maksimal 160 karakter."),
  showBrandText: z.boolean(),
  faviconPath: z
    .string()
    .trim()
    .max(255, "Path favicon terlalu panjang.")
    .optional()
    .or(z.literal("")),
});
export type SiteBrandingInput = z.infer<typeof siteBrandingSchema>;
