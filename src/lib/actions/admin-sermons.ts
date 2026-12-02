"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicSermons } from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import { extractYouTubeId, generateUniqueSlug } from "@/lib/utils";
import {
  sermonCategorySchema,
  sermonSchema,
  type SermonCategoryInput,
  type SermonInput,
} from "@/lib/validations/admin";

export async function saveSermonCategoryAction(
  input: SermonCategoryInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = sermonCategorySchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data kategori tidak valid.",
    };
  }

  try {
    const allCategories = await prisma.sermonCategory.findMany({
      select: { id: true, name: true, slug: true },
    });

    const normalizedName = parsed.data.name.trim().toLowerCase();
    const nameTaken = allCategories.some(
      (c) => c.name.trim().toLowerCase() === normalizedName && c.id !== id
    );
    if (nameTaken) {
      return { ok: false, error: "Nama kategori ceramah sudah digunakan." };
    }

    const otherSlugs = allCategories
      .filter((c) => c.id !== id)
      .map((c) => c.slug);
    const slug = generateUniqueSlug(parsed.data.name, otherSlugs);

    if (id !== undefined) {
      await prisma.sermonCategory.update({
        where: { id },
        data: {
          name: parsed.data.name,
          slug,
          description: parsed.data.description || null,
        },
      });
    } else {
      await prisma.sermonCategory.create({
        data: {
          name: parsed.data.name,
          slug,
          description: parsed.data.description || null,
        },
      });
    }

    revalidatePublicSermons();
    revalidatePath("/admin/kategori-ceramah");
    revalidatePath("/admin/ceramah");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan kategori ceramah." };
  }
}

export async function deleteSermonCategoryAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const usedCount = await prisma.sermon.count({
      where: { categoryId: id },
    });
    if (usedCount > 0) {
      return {
        ok: false,
        error: `Kategori tidak dapat dihapus karena masih memiliki ${usedCount} ceramah.`,
      };
    }

    await prisma.sermonCategory.delete({ where: { id } });
    revalidatePublicSermons();
    revalidatePath("/admin/kategori-ceramah");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus kategori ceramah." };
  }
}

export async function saveSermonAction(
  input: SermonInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = sermonSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data ceramah tidak valid.",
    };
  }

  const youtubeId = parsed.data.youtubeUrl
    ? extractYouTubeId(parsed.data.youtubeUrl)
    : null;
  const audioPath = parsed.data.audioPath || null;
  const materialPath = parsed.data.materialPath || null;

  if (!youtubeId && !audioPath) {
    return {
      ok: false,
      error: "Minimal satu media wajib diisi: URL YouTube atau berkas audio.",
    };
  }

  const publishedAt = new Date(`${parsed.data.publishedAt}T07:00:00+07:00`);

  try {
    if (id !== undefined) {
      const existing = await prisma.sermon.findUnique({ where: { id } });
      if (!existing) {
        return { ok: false, error: "Data ceramah tidak ditemukan." };
      }

      await prisma.sermon.update({
        where: { id },
        data: {
          title: parsed.data.title,
          description: parsed.data.description,
          categoryId: parsed.data.categoryId,
          publishedAt,
          youtubeId,
          audioPath,
          materialPath,
        },
      });

      if (existing.audioPath && existing.audioPath !== audioPath) {
        await deleteUploadedFile(existing.audioPath);
      }
      if (existing.materialPath && existing.materialPath !== materialPath) {
        await deleteUploadedFile(existing.materialPath);
      }
    } else {
      const existingSlugs = (
        await prisma.sermon.findMany({ select: { slug: true } })
      ).map((s) => s.slug);

      const slug = generateUniqueSlug(parsed.data.title, existingSlugs);

      await prisma.sermon.create({
        data: {
          title: parsed.data.title,
          slug,
          description: parsed.data.description,
          categoryId: parsed.data.categoryId,
          publishedAt,
          youtubeId,
          audioPath,
          materialPath,
        },
      });
    }

    revalidatePublicSermons();
    revalidatePath("/admin/ceramah");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan data ceramah." };
  }
}

export async function deleteSermonAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const existing = await prisma.sermon.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Ceramah tidak ditemukan." };
    }

    await prisma.sermon.delete({ where: { id } });
    await deleteUploadedFile(existing.audioPath);
    await deleteUploadedFile(existing.materialPath);

    revalidatePublicSermons();
    revalidatePath("/admin/ceramah");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus ceramah." };
  }
}
