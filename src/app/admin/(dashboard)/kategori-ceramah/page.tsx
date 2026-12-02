import { SermonCategoriesTable } from "@/components/admin/tables/sermon-categories-table";
import { prisma } from "@/lib/prisma";

export default async function AdminKategoriCeramahPage() {
  const rows = await prisma.sermonCategory.findMany({
    include: { _count: { select: { sermons: true } } },
    orderBy: { id: "asc" },
  });

  const categories = rows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    description: c.description,
    createdAt: c.createdAt.toISOString(),
    sermonCount: c._count.sermons,
  }));

  return <SermonCategoriesTable categories={categories} />;
}
