import { z } from "zod";
import { extractYouTubeId } from "@/lib/utils";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

export function resolveHeroYoutubeId(raw?: string | null): string | null {
  const trimmed = raw?.trim() ?? "";
  if (!trimmed) return null;
  if (YOUTUBE_ID_REGEX.test(trimmed)) return trimmed;
  return extractYouTubeId(trimmed);
}

const sectionTitleSchema = z
  .string()
  .trim()
  .min(2, "Judul bagian minimal 2 karakter.")
  .max(120, "Judul bagian maksimal 120 karakter.");

const sectionSubtitleSchema = z
  .string()
  .trim()
  .max(255, "Subjudul bagian maksimal 255 karakter.");

export const homeHeroSchema = z
  .object({
    heroType: z.enum(["VIDEO", "PHOTO"], {
      errorMap: () => ({ message: "Pilih tipe media Hero." }),
    }),
    heroGreeting: z
      .string()
      .trim()
      .min(2, "Salam pembuka minimal 2 karakter.")
      .max(180, "Salam pembuka maksimal 180 karakter."),
    heroHeading: z
      .string()
      .trim()
      .min(2, "Judul utama Hero minimal 2 karakter.")
      .max(120, "Judul utama Hero maksimal 120 karakter."),
    heroTagline: z
      .string()
      .trim()
      .min(5, "Tagline Hero minimal 5 karakter.")
      .max(300, "Tagline Hero maksimal 300 karakter."),
    heroPosterPath: z
      .string()
      .trim()
      .max(255, "Path gambar poster terlalu panjang.")
      .optional()
      .or(z.literal("")),
    heroPosterAlt: z
      .string()
      .trim()
      .min(3, "Teks alternatif gambar minimal 3 karakter.")
      .max(180, "Teks alternatif gambar maksimal 180 karakter."),
    heroYoutubeInput: z
      .string()
      .trim()
      .max(255, "URL atau ID YouTube maksimal 255 karakter.")
      .optional()
      .or(z.literal("")),
    heroVideoTitle: z
      .string()
      .trim()
      .max(160, "Judul video maksimal 160 karakter.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.heroType === "VIDEO") {
      if (!resolveHeroYoutubeId(data.heroYoutubeInput)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["heroYoutubeInput"],
          message:
            "Masukkan tautan YouTube yang valid atau ID video 11 karakter.",
        });
      }
      if (!data.heroVideoTitle || data.heroVideoTitle.trim().length < 3) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["heroVideoTitle"],
          message: "Judul video pengenalan minimal 3 karakter.",
        });
      }
    }

    if (data.heroType === "PHOTO" && !data.heroPosterPath?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["heroPosterPath"],
        message: "Gambar utama Hero wajib diisi untuk mode Foto.",
      });
    }
  });
export type HomeHeroInput = z.infer<typeof homeHeroSchema>;

export const homeSectionsSchema = z.object({
  featuredSermonId: z.number().int().positive().nullable(),
  showSermons: z.boolean(),
  sermonsTitle: sectionTitleSchema,
  sermonsSubtitle: sectionSubtitleSchema,
  showEvents: z.boolean(),
  eventsTitle: sectionTitleSchema,
  eventsSubtitle: sectionSubtitleSchema,
  showArticles: z.boolean(),
  articlesTitle: sectionTitleSchema,
  articlesSubtitle: sectionSubtitleSchema,
  showTestimonials: z.boolean(),
  testimonialsTitle: sectionTitleSchema,
  testimonialsSubtitle: sectionSubtitleSchema,
  showSocial: z.boolean(),
  socialTitle: sectionTitleSchema,
  socialSubtitle: sectionSubtitleSchema,
});
export type HomeSectionsInput = z.infer<typeof homeSectionsSchema>;

export const homeSeoSchema = z.object({
  seoTitle: z
    .string()
    .trim()
    .min(5, "Judul SEO beranda minimal 5 karakter.")
    .max(120, "Judul SEO beranda maksimal 120 karakter."),
  seoDescription: z
    .string()
    .trim()
    .min(10, "Deskripsi SEO beranda minimal 10 karakter.")
    .max(255, "Deskripsi SEO beranda maksimal 255 karakter."),
});
export type HomeSeoInput = z.infer<typeof homeSeoSchema>;
