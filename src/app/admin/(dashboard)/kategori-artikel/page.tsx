import { ArticleCategoriesTable } from "@/components/admin/tables/article-categories-table";
import { prisma } from "@/lib/prisma";

export default async function AdminKategoriArtikelPage() {
  const rows = await prisma.articleCategory.findMany({
    include: { _count: { select: { articles: true } } },
    orderBy: { id: "asc" },
  });

  const categories = rows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    articleCount: c._count.articles,
  }));

  return <ArticleCategoriesTable categories={categories} />;
}
