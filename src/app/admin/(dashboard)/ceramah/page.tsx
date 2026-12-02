import { SermonsTable } from "@/components/admin/tables/sermons-table";
import { prisma } from "@/lib/prisma";

export default async function AdminCeramahPage() {
  const rows = await prisma.sermon.findMany({
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });

  const sermons = rows.map((s) => ({
    id: s.id,
    title: s.title,
    slug: s.slug,
    description: s.description,
    youtubeId: s.youtubeId,
    audioPath: s.audioPath,
    materialPath: s.materialPath,
    categoryId: s.categoryId,
    category: {
      id: s.category.id,
      name: s.category.name,
      slug: s.category.slug,
      description: s.category.description,
      createdAt: s.category.createdAt.toISOString(),
    },
    publishedAt: s.publishedAt.toISOString(),
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  }));

  return <SermonsTable sermons={sermons} />;
}
