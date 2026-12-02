import { z } from "zod";
import { extractYouTubeId } from "@/lib/utils";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email wajib diisi.")
    .max(120, "Email maksimal 120 karakter.")
    .email("Format email tidak valid."),
  password: z
    .string()
    .min(6, "Kata sandi minimal 6 karakter.")
    .max(100, "Kata sandi maksimal 100 karakter."),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const eventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul jadwal minimal 3 karakter.")
    .max(150, "Judul jadwal maksimal 150 karakter."),
  startAt: z
    .string()
    .trim()
    .min(1, "Tanggal dan jam mulai wajib diisi.")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Format tanggal dan jam tidak valid."),
  venue: z
    .string()
    .trim()
    .min(3, "Tempat acara minimal 3 karakter.")
    .max(150, "Tempat acara maksimal 150 karakter."),
  city: z
    .string()
    .trim()
    .min(2, "Kota atau kabupaten minimal 2 karakter.")
    .max(80, "Kota atau kabupaten maksimal 80 karakter."),
  description: z
    .string()
    .trim()
    .max(500, "Deskripsi maksimal 500 karakter.")
    .optional()
    .or(z.literal("")),
});
export type EventInput = z.infer<typeof eventSchema>;

export const sermonCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama kategori minimal 3 karakter.")
    .max(60, "Nama kategori maksimal 60 karakter."),
  description: z
    .string()
    .trim()
    .max(300, "Deskripsi maksimal 300 karakter.")
    .optional()
    .or(z.literal("")),
});
export type SermonCategoryInput = z.infer<typeof sermonCategorySchema>;

export const sermonSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Judul ceramah minimal 3 karakter.")
      .max(150, "Judul ceramah maksimal 150 karakter."),
    description: z
      .string()
      .trim()
      .min(10, "Deskripsi minimal 10 karakter.")
      .max(2000, "Deskripsi maksimal 2000 karakter."),
    categoryId: z.coerce
      .number()
      .int()
      .positive("Kategori ceramah wajib dipilih."),
    publishedAt: z
      .string()
      .trim()
      .min(1, "Tanggal terbit wajib diisi.")
      .refine((value) => !Number.isNaN(Date.parse(value)), "Format tanggal terbit tidak valid."),
    youtubeUrl: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),
    audioPath: z
      .string()
      .trim()
      .max(255, "Path audio terlalu panjang.")
      .optional()
      .or(z.literal("")),
    materialPath: z
      .string()
      .trim()
      .max(255, "Path materi PDF terlalu panjang.")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const hasYoutube = Boolean(data.youtubeUrl && data.youtubeUrl.length > 0);
    const hasAudio = Boolean(data.audioPath && data.audioPath.length > 0);

    if (hasYoutube && !extractYouTubeId(data.youtubeUrl || "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["youtubeUrl"],
        message:
          "URL YouTube tidak valid. Gunakan format youtube.com/watch?v=, youtu.be/, atau youtube.com/live/.",
      });
    }

    if (!hasYoutube && !hasAudio) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["youtubeUrl"],
        message: "Minimal satu media wajib diisi: URL YouTube atau berkas audio.",
      });
    }
  });
export type SermonInput = z.infer<typeof sermonSchema>;

export const articleCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama kategori minimal 3 karakter.")
    .max(60, "Nama kategori maksimal 60 karakter."),
});
export type ArticleCategoryInput = z.infer<typeof articleCategorySchema>;

export const articleTagSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Setiap tag minimal 2 karakter.")
  .max(30, "Setiap tag maksimal 30 karakter.");

export const articleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul artikel minimal 3 karakter.")
    .max(150, "Judul artikel maksimal 150 karakter."),
  excerpt: z
    .string()
    .trim()
    .min(20, "Ringkasan minimal 20 karakter.")
    .max(300, "Ringkasan maksimal 300 karakter."),
  content: z
    .string()
    .trim()
    .min(100, "Isi artikel minimal 100 karakter."),
  coverPath: z
    .string()
    .trim()
    .max(255, "Path gambar sampul terlalu panjang.")
    .optional()
    .or(z.literal("")),
  categoryId: z.coerce
    .number()
    .int()
    .positive("Kategori artikel wajib dipilih."),
  tags: z
    .array(articleTagSchema)
    .max(5, "Maksimal 5 tag per artikel."),
  publishedAt: z
    .string()
    .trim()
    .min(1, "Tanggal terbit wajib diisi.")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Format tanggal terbit tidak valid."),
});
export type ArticleInput = z.infer<typeof articleSchema>;

export const gallerySchema = z
  .object({
    type: z.enum(["PHOTO", "VIDEO"]),
    title: z
      .string()
      .trim()
      .min(3, "Judul minimal 3 karakter.")
      .max(120, "Judul maksimal 120 karakter."),
    caption: z
      .string()
      .trim()
      .max(300, "Keterangan maksimal 300 karakter.")
      .optional()
      .or(z.literal("")),
    imagePath: z
      .string()
      .trim()
      .max(255)
      .optional()
      .or(z.literal("")),
    youtubeUrl: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.type === "PHOTO" && !data.imagePath) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["imagePath"],
        message: "Foto wajib diunggah untuk item galeri bertipe foto.",
      });
    }
    if (data.type === "VIDEO") {
      if (!data.youtubeUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["youtubeUrl"],
          message: "URL YouTube wajib diisi untuk item galeri bertipe video.",
        });
      } else if (!extractYouTubeId(data.youtubeUrl)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["youtubeUrl"],
          message: "URL YouTube tidak valid.",
        });
      }
    }
  });
export type GalleryInput = z.infer<typeof gallerySchema>;

export const testimonialSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nama minimal 3 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  origin: z
    .string()
    .trim()
    .min(3, "Asal atau keterangan minimal 3 karakter.")
    .max(100, "Asal atau keterangan maksimal 100 karakter."),
  message: z
    .string()
    .trim()
    .min(20, "Isi testimoni minimal 20 karakter.")
    .max(500, "Isi testimoni maksimal 500 karakter."),
});
export type TestimonialInput = z.infer<typeof testimonialSchema>;

export const currentYear = new Date().getFullYear();

export const bookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Judul karya minimal 3 karakter.")
    .max(150, "Judul karya maksimal 150 karakter."),
  year: z
    .union([
      z.literal(""),
      z.coerce
        .number()
        .int("Tahun terbit harus berupa angka bulat.")
        .min(1950, "Tahun terbit minimal 1950.")
        .max(currentYear, `Tahun terbit maksimal ${currentYear}.`),
    ])
    .optional(),
  description: z
    .string()
    .trim()
    .min(10, "Deskripsi minimal 10 karakter.")
    .max(1000, "Deskripsi maksimal 1000 karakter."),
  coverPath: z
    .string()
    .trim()
    .max(255)
    .optional()
    .or(z.literal("")),
});
export type BookInput = z.infer<typeof bookSchema>;

export const liveStatusSchema = z
  .object({
    isLive: z.boolean(),
    title: z
      .string()
      .trim()
      .max(100, "Judul siaran maksimal 100 karakter.")
      .optional()
      .or(z.literal("")),
    youtubeUrl: z
      .string()
      .trim()
      .max(255)
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.isLive) {
      if (!data.youtubeUrl) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["youtubeUrl"],
          message: "URL YouTube wajib diisi saat indikator live aktif.",
        });
      } else if (!extractYouTubeId(data.youtubeUrl)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["youtubeUrl"],
          message: "URL YouTube tidak valid.",
        });
      }
    }
  });
export type LiveStatusInput = z.infer<typeof liveStatusSchema>;

export const UPLOAD_LIMITS = {
  imageMaxBytes: 3 * 1024 * 1024, // 3 MB
  iconMaxBytes: 2 * 1024 * 1024, // 2 MB
  pdfMaxBytes: 10 * 1024 * 1024, // 10 MB
  audioMaxBytes: 50 * 1024 * 1024, // 50 MB
  imageMimeTypes: ["image/jpeg", "image/png", "image/webp"],
  iconMimeTypes: [
    "image/x-icon",
    "image/vnd.microsoft.icon",
    "image/png",
    "image/webp",
    "image/jpeg",
  ],
  pdfMimeTypes: ["application/pdf"],
  audioMimeTypes: ["audio/mpeg", "audio/mp3", "audio/mp4", "audio/x-m4a", "audio/aac"],
} as const;
