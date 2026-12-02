import { GalleryTable } from "@/components/admin/tables/gallery-table";
import { prisma } from "@/lib/prisma";

export default async function AdminGaleriPage() {
  const rows = await prisma.galleryItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  const items = rows.map((item) => ({
    id: item.id,
    type: item.type,
    title: item.title,
    caption: item.caption,
    imagePath: item.imagePath,
    youtubeId: item.youtubeId,
    createdAt: item.createdAt.toISOString(),
  }));

  return <GalleryTable items={items} />;
}
