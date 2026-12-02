import { notFound } from "next/navigation";
import { GalleryForm } from "@/components/admin/forms/gallery-form";
import { prisma } from "@/lib/prisma";

export default async function AdminGaleriEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const row = await prisma.galleryItem.findUnique({ where: { id } });
  if (!row) notFound();

  return (
    <GalleryForm
      initialData={{
        id: row.id,
        type: row.type,
        title: row.title,
        caption: row.caption,
        imagePath: row.imagePath,
        youtubeId: row.youtubeId,
        createdAt: row.createdAt.toISOString(),
      }}
    />
  );
}
