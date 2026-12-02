import { SermonForm } from "@/components/admin/forms/sermon-form";
import { prisma } from "@/lib/prisma";

export default async function AdminCeramahBaruPage() {
  const categories = await prisma.sermonCategory.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <SermonForm
      categories={categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        createdAt: c.createdAt.toISOString(),
      }))}
    />
  );
}
