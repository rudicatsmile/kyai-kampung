import { ArticlesTable } from "@/components/admin/tables/articles-table";
import { prisma } from "@/lib/prisma";

export default async function AdminArtikelPage() {
  const rows = await prisma.article.findMany({
    include: { category: true, tags: true },
    orderBy: { publishedAt: "desc" },
  });

  const articles = rows.map((a) => ({
    id: a.id,
    title: a.title,
    slug: a.slug,
    excerpt: a.excerpt,
    content: a.content,
    coverPath: a.coverPath,
    categoryId: a.categoryId,
    category: {
      id: a.category.id,
      name: a.category.name,
      slug: a.category.slug,
      createdAt: a.category.createdAt.toISOString(),
    },
    tags: a.tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
    publishedAt: a.publishedAt.toISOString(),
    createdAt: a.createdAt.toISOString(),
    updatedAt: a.updatedAt.toISOString(),
  }));

  return <ArticlesTable articles={articles} />;
}
