import { z } from "zod";

export const SOCIAL_ICON_NAMES = [
  "instagram",
  "youtube",
  "tiktok",
  "facebook",
  "whatsapp",
  "telegram",
  "website",
  "podcast",
  "other",
] as const;

export type SocialIconName = (typeof SOCIAL_ICON_NAMES)[number];

export const SOCIAL_ICON_OPTIONS: ReadonlyArray<{
  value: SocialIconName;
  label: string;
}> = [
  { value: "instagram", label: "Instagram" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "facebook", label: "Facebook" },
  { value: "whatsapp", label: "WhatsApp / Saluran WA" },
  { value: "telegram", label: "Telegram" },
  { value: "website", label: "Website / Portal" },
  { value: "podcast", label: "Podcast / Audio" },
  { value: "other", label: "Media Sosial Lainnya" },
];

export function normalizeSocialIcon(icon: string): SocialIconName {
  return SOCIAL_ICON_NAMES.includes(icon as SocialIconName)
    ? (icon as SocialIconName)
    : "other";
}

export function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export const siteContactSchema = z.object({
  secretariatName: z
    .string()
    .trim()
    .min(3, "Nama sekretariat minimal 3 karakter.")
    .max(180, "Nama sekretariat maksimal 180 karakter."),
  address: z
    .string()
    .trim()
    .min(5, "Alamat sekretariat minimal 5 karakter.")
    .max(255, "Alamat sekretariat maksimal 255 karakter."),
  city: z
    .string()
    .trim()
    .min(2, "Kota atau wilayah minimal 2 karakter.")
    .max(120, "Kota atau wilayah maksimal 120 karakter."),
  whatsappDisplay: z
    .string()
    .trim()
    .min(5, "Tampilan nomor WhatsApp minimal 5 karakter.")
    .max(60, "Tampilan nomor WhatsApp maksimal 60 karakter."),
  whatsappUrl: z
    .string()
    .trim()
    .min(1, "Tautan WhatsApp wajib diisi.")
    .max(255, "Tautan WhatsApp maksimal 255 karakter.")
    .refine(
      isValidHttpUrl,
      "Tautan WhatsApp harus berupa URL http:// atau https:// yang valid."
    ),
  email: z
    .string()
    .trim()
    .min(1, "Alamat email resmi wajib diisi.")
    .email("Format alamat email tidak valid.")
    .max(160, "Alamat email maksimal 160 karakter."),
  serviceHours: z
    .string()
    .trim()
    .min(3, "Jam layanan minimal 3 karakter.")
    .max(160, "Jam layanan maksimal 160 karakter."),
  footerTagline: z
    .string()
    .trim()
    .min(5, "Tagline footer minimal 5 karakter.")
    .max(180, "Tagline footer maksimal 180 karakter."),
});
export type SiteContactInput = z.infer<typeof siteContactSchema>;

export const socialLinkSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama platform minimal 2 karakter.")
    .max(80, "Nama platform maksimal 80 karakter."),
  handle: z
    .string()
    .trim()
    .min(1, "Handle atau keterangan akun wajib diisi.")
    .max(120, "Handle maksimal 120 karakter."),
  url: z
    .string()
    .trim()
    .min(1, "Tautan media sosial wajib diisi.")
    .max(500, "Tautan media sosial maksimal 500 karakter.")
    .refine(
      isValidHttpUrl,
      "Tautan media sosial harus berupa URL http:// atau https:// yang valid."
    ),
  icon: z.enum(SOCIAL_ICON_NAMES, {
    errorMap: () => ({ message: "Pilih ikon media sosial yang tersedia." }),
  }),
  isActive: z.boolean(),
});
export type SocialLinkInput = z.infer<typeof socialLinkSchema>;
