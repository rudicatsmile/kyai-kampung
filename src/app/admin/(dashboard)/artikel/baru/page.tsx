import { ArticleForm } from "@/components/admin/forms/article-form";
import { prisma } from "@/lib/prisma";

export default async function AdminArtikelBaruPage() {
  const categories = await prisma.articleCategory.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <ArticleForm
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        createdAt: c.createdAt.toISOString(),
      }))}
    />
  );
}
