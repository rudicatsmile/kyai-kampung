import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/forms/article-form";
import { prisma } from "@/lib/prisma";

export default async function AdminArtikelEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const [row, categories] = await Promise.all([
    prisma.article.findUnique({
      where: { id },
      include: { category: true, tags: true },
    }),
    prisma.articleCategory.findMany({ orderBy: { id: "asc" } }),
  ]);

  if (!row) notFound();

  return (
    <ArticleForm
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        createdAt: c.createdAt.toISOString(),
      }))}
      initialData={{
        id: row.id,
        title: row.title,
        slug: row.slug,
        excerpt: row.excerpt,
        content: row.content,
        coverPath: row.coverPath,
        categoryId: row.categoryId,
        category: {
          id: row.category.id,
          name: row.category.name,
          slug: row.category.slug,
          createdAt: row.category.createdAt.toISOString(),
        },
        tags: row.tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
        publishedAt: row.publishedAt.toISOString(),
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
      }}
    />
  );
}
