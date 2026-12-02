"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import {
  revalidatePublicBooks,
  revalidatePublicGallery,
  revalidatePublicLive,
  revalidatePublicTestimonials,
} from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import { extractYouTubeId } from "@/lib/utils";
import {
  bookSchema,
  gallerySchema,
  liveStatusSchema,
  testimonialSchema,
  type BookInput,
  type GalleryInput,
  type LiveStatusInput,
  type TestimonialInput,
} from "@/lib/validations/admin";

export async function saveGalleryAction(
  input: GalleryInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = gallerySchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data galeri tidak valid.",
    };
  }

  const imagePath =
    parsed.data.type === "PHOTO" ? parsed.data.imagePath || null : null;
  const youtubeId =
    parsed.data.type === "VIDEO" && parsed.data.youtubeUrl
      ? extractYouTubeId(parsed.data.youtubeUrl)
      : null;

  try {
    if (id !== undefined) {
      const existing = await prisma.galleryItem.findUnique({ where: { id } });
      if (!existing) {
        return { ok: false, error: "Item galeri tidak ditemukan." };
      }

      await prisma.galleryItem.update({
        where: { id },
        data: {
          type: parsed.data.type,
          title: parsed.data.title,
          caption: parsed.data.caption || null,
          imagePath,
          youtubeId,
        },
      });

      if (existing.imagePath && existing.imagePath !== imagePath) {
        await deleteUploadedFile(existing.imagePath);
      }
    } else {
      await prisma.galleryItem.create({
        data: {
          type: parsed.data.type,
          title: parsed.data.title,
          caption: parsed.data.caption || null,
          imagePath,
          youtubeId,
        },
      });
    }

    revalidatePublicGallery();
    revalidatePath("/admin/galeri");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan item galeri." };
  }
}

export async function deleteGalleryAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const existing = await prisma.galleryItem.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Item galeri tidak ditemukan." };
    }

    await prisma.galleryItem.delete({ where: { id } });
    await deleteUploadedFile(existing.imagePath);

    revalidatePublicGallery();
    revalidatePath("/admin/galeri");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus item galeri." };
  }
}

export async function saveTestimonialAction(
  input: TestimonialInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = testimonialSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data testimoni tidak valid.",
    };
  }

  try {
    if (id !== undefined) {
      await prisma.testimonial.update({
        where: { id },
        data: {
          name: parsed.data.name,
          origin: parsed.data.origin,
          message: parsed.data.message,
        },
      });
    } else {
      await prisma.testimonial.create({
        data: {
          name: parsed.data.name,
          origin: parsed.data.origin,
          message: parsed.data.message,
        },
      });
    }

    revalidatePublicTestimonials();
    revalidatePath("/admin/testimoni");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan testimoni." };
  }
}

export async function deleteTestimonialAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    await prisma.testimonial.delete({ where: { id } });
    revalidatePublicTestimonials();
    revalidatePath("/admin/testimoni");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus testimoni." };
  }
}

export async function saveBookAction(
  input: BookInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = bookSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data karya / buku tidak valid.",
    };
  }

  const year =
    typeof parsed.data.year === "number" && !Number.isNaN(parsed.data.year)
      ? parsed.data.year
      : null;
  const coverPath = parsed.data.coverPath || null;

  try {
    if (id !== undefined) {
      const existing = await prisma.book.findUnique({ where: { id } });
      if (!existing) {
        return { ok: false, error: "Data buku tidak ditemukan." };
      }

      await prisma.book.update({
        where: { id },
        data: {
          title: parsed.data.title,
          year,
          description: parsed.data.description,
          coverPath,
        },
      });

      if (existing.coverPath && existing.coverPath !== coverPath) {
        await deleteUploadedFile(existing.coverPath);
      }
    } else {
      await prisma.book.create({
        data: {
          title: parsed.data.title,
          year,
          description: parsed.data.description,
          coverPath,
        },
      });
    }

    revalidatePublicBooks();
    revalidatePath("/admin/buku");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan karya / buku." };
  }
}

export async function deleteBookAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const existing = await prisma.book.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Data buku tidak ditemukan." };
    }

    await prisma.book.delete({ where: { id } });
    await deleteUploadedFile(existing.coverPath);

    revalidatePublicBooks();
    revalidatePath("/admin/buku");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus karya / buku." };
  }
}

export async function updateLiveStatusAction(
  input: LiveStatusInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = liveStatusSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Pengaturan live tidak valid.",
    };
  }

  try {
    await prisma.liveStatus.upsert({
      where: { id: 1 },
      update: {
        isLive: parsed.data.isLive,
        title: parsed.data.title || null,
        youtubeUrl: parsed.data.youtubeUrl || null,
      },
      create: {
        id: 1,
        isLive: parsed.data.isLive,
        title: parsed.data.title || null,
        youtubeUrl: parsed.data.youtubeUrl || null,
      },
    });

    revalidatePublicLive();
    revalidatePath("/admin/live");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal memperbarui status live." };
  }
}
