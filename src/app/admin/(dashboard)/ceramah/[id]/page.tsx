import { notFound } from "next/navigation";
import { SermonForm } from "@/components/admin/forms/sermon-form";
import { prisma } from "@/lib/prisma";

export default async function AdminCeramahEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const [row, categories] = await Promise.all([
    prisma.sermon.findUnique({ where: { id }, include: { category: true } }),
    prisma.sermonCategory.findMany({ orderBy: { id: "asc" } }),
  ]);

  if (!row) notFound();

  return (
    <SermonForm
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        createdAt: c.createdAt.toISOString(),
      }))}
      initialData={{
        id: row.id,
        title: row.title,
        slug: row.slug,
        description: row.description,
        youtubeId: row.youtubeId,
        audioPath: row.audioPath,
        materialPath: row.materialPath,
        categoryId: row.categoryId,
        category: {
          id: row.category.id,
          name: row.category.name,
          slug: row.category.slug,
          description: row.category.description,
          createdAt: row.category.createdAt.toISOString(),
        },
        publishedAt: row.publishedAt.toISOString(),
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
      }}
    />
  );
}
