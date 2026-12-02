import { z } from "zod";

export function splitBiographyParagraphs(raw: string): string[] {
  return raw
    .split(/\r?\n\s*\r?\n+/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0);
}

export const profileBiographySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Nama lengkap minimal 3 karakter.")
    .max(120, "Nama lengkap maksimal 120 karakter."),
  nickname: z
    .string()
    .trim()
    .min(2, "Julukan atau sebutan minimal 2 karakter.")
    .max(80, "Julukan maksimal 80 karakter."),
  origin: z
    .string()
    .trim()
    .min(2, "Asal daerah minimal 2 karakter.")
    .max(100, "Asal daerah maksimal 100 karakter."),
  portraitPath: z
    .string()
    .trim()
    .max(255, "Path foto terlalu panjang.")
    .optional()
    .or(z.literal("")),
  portraitAlt: z
    .string()
    .trim()
    .min(3, "Teks alternatif foto minimal 3 karakter.")
    .max(160, "Teks alternatif foto maksimal 160 karakter."),
  biography: z
    .string()
    .trim()
    .min(20, "Teks biografi minimal 20 karakter.")
    .max(10000, "Teks biografi maksimal 10000 karakter.")
    .refine(
      (val) => splitBiographyParagraphs(val).length > 0,
      "Isi minimal satu paragraf biografi."
    ),
});
export type ProfileBiographyInput = z.infer<typeof profileBiographySchema>;

export const profileTimelineItemSchema = z.object({
  year: z
    .string()
    .trim()
    .min(2, "Tahun minimal 2 karakter.")
    .max(20, "Tahun maksimal 20 karakter."),
  title: z
    .string()
    .trim()
    .min(3, "Judul kegiatan atau jenjang minimal 3 karakter.")
    .max(150, "Judul maksimal 150 karakter."),
  place: z
    .string()
    .trim()
    .min(2, "Tempat atau lembaga minimal 2 karakter.")
    .max(150, "Tempat maksimal 150 karakter."),
  description: z
    .string()
    .trim()
    .min(5, "Keterangan minimal 5 karakter.")
    .max(500, "Keterangan maksimal 500 karakter."),
});

export const profileTimelineListSchema = z.object({
  items: z.array(profileTimelineItemSchema),
});
export type ProfileTimelineListInput = z.infer<typeof profileTimelineListSchema>;

export const profileMissionItemSchema = z.object({
  content: z
    .string()
    .trim()
    .min(5, "Kalimat misi minimal 5 karakter.")
    .max(500, "Kalimat misi maksimal 500 karakter."),
});

export const profileVisionMissionSchema = z.object({
  vision: z
    .string()
    .trim()
    .min(10, "Kalimat visi minimal 10 karakter.")
    .max(1000, "Kalimat visi maksimal 1000 karakter."),
  missions: z.array(profileMissionItemSchema),
});
export type ProfileVisionMissionInput = z.infer<typeof profileVisionMissionSchema>;

export const profileValueItemSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Judul nilai minimal 2 karakter.")
    .max(100, "Judul nilai maksimal 100 karakter."),
  description: z
    .string()
    .trim()
    .min(5, "Penjelasan nilai minimal 5 karakter.")
    .max(500, "Penjelasan nilai maksimal 500 karakter."),
});

export const profileValuesListSchema = z.object({
  items: z.array(profileValueItemSchema),
});
export type ProfileValuesListInput = z.infer<typeof profileValuesListSchema>;
