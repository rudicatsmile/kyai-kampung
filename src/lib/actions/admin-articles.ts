"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicArticles } from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import { generateUniqueSlug, slugify } from "@/lib/utils";
import {
  articleCategorySchema,
  articleSchema,
  type ArticleCategoryInput,
  type ArticleInput,
} from "@/lib/validations/admin";

export async function saveArticleCategoryAction(
  input: ArticleCategoryInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = articleCategorySchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data kategori tidak valid.",
    };
  }

  try {
    const allCategories = await prisma.articleCategory.findMany({
      select: { id: true, name: true, slug: true },
    });
    const normalized = parsed.data.name.trim().toLowerCase();
    const taken = allCategories.some(
      (c) => c.name.trim().toLowerCase() === normalized && c.id !== id
    );
    if (taken) {
      return { ok: false, error: "Nama kategori artikel sudah digunakan." };
    }

    const otherSlugs = allCategories
      .filter((c) => c.id !== id)
      .map((c) => c.slug);
    const slug = generateUniqueSlug(parsed.data.name, otherSlugs);

    if (id !== undefined) {
      await prisma.articleCategory.update({
        where: { id },
        data: { name: parsed.data.name, slug },
      });
    } else {
      await prisma.articleCategory.create({
        data: { name: parsed.data.name, slug },
      });
    }

    revalidatePublicArticles();
    revalidatePath("/admin/kategori-artikel");
    revalidatePath("/admin/artikel");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan kategori artikel." };
  }
}

export async function deleteArticleCategoryAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const usedCount = await prisma.article.count({
      where: { categoryId: id },
    });
    if (usedCount > 0) {
      return {
        ok: false,
        error: `Kategori tidak dapat dihapus karena masih digunakan oleh ${usedCount} artikel.`,
      };
    }

    await prisma.articleCategory.delete({ where: { id } });
    revalidatePublicArticles();
    revalidatePath("/admin/kategori-artikel");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus kategori artikel." };
  }
}

async function resolveTagIds(tagNames: string[]): Promise<number[]> {
  const uniqueNames = Array.from(
    new Set(tagNames.map((name) => name.trim().toLowerCase()).filter(Boolean))
  ).slice(0, 5);

  const ids: number[] = [];
  for (const name of uniqueNames) {
    const slug = slugify(name) || `tag-${Date.now()}`;
    const saved = await prisma.tag.upsert({
      where: { name },
      update: {},
      create: { name, slug },
    });
    ids.push(saved.id);
  }
  return ids;
}

export async function saveArticleAction(
  input: ArticleInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = articleSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data artikel tidak valid.",
    };
  }

  const coverPath = parsed.data.coverPath || null;
  const publishedAt = new Date(`${parsed.data.publishedAt}T08:00:00+07:00`);

  try {
    const tagIds = await resolveTagIds(parsed.data.tags);

    if (id !== undefined) {
      const existing = await prisma.article.findUnique({ where: { id } });
      if (!existing) {
        return { ok: false, error: "Artikel tidak ditemukan." };
      }

      await prisma.article.update({
        where: { id },
        data: {
          title: parsed.data.title,
          excerpt: parsed.data.excerpt,
          content: parsed.data.content,
          coverPath,
          categoryId: parsed.data.categoryId,
          publishedAt,
          tags: {
            set: tagIds.map((tagId) => ({ id: tagId })),
          },
        },
      });

      if (existing.coverPath && existing.coverPath !== coverPath) {
        await deleteUploadedFile(existing.coverPath);
      }
    } else {
      const existingSlugs = (
        await prisma.article.findMany({ select: { slug: true } })
      ).map((a) => a.slug);
      const slug = generateUniqueSlug(parsed.data.title, existingSlugs);

      await prisma.article.create({
        data: {
          title: parsed.data.title,
          slug,
          excerpt: parsed.data.excerpt,
          content: parsed.data.content,
          coverPath,
          categoryId: parsed.data.categoryId,
          publishedAt,
          tags: {
            connect: tagIds.map((tagId) => ({ id: tagId })),
          },
        },
      });
    }

    revalidatePublicArticles();
    revalidatePath("/admin/artikel");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan artikel." };
  }
}

export async function deleteArticleAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    const existing = await prisma.article.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Artikel tidak ditemukan." };
    }

    await prisma.article.delete({ where: { id } });
    await deleteUploadedFile(existing.coverPath);

    revalidatePublicArticles();
    revalidatePath("/admin/artikel");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus artikel." };
  }
}
