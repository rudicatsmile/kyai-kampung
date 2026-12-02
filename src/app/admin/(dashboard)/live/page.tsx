import { LiveStatusForm } from "@/components/admin/tables/live-status-form";
import { prisma } from "@/lib/prisma";

export default async function AdminLivePage() {
  const row = await prisma.liveStatus.findUnique({ where: { id: 1 } });

  const initialData = row
    ? {
        id: row.id,
        isLive: row.isLive,
        title: row.title,
        youtubeUrl: row.youtubeUrl,
        updatedAt: row.updatedAt.toISOString(),
      }
    : {
        id: 1,
        isLive: false,
        title: null,
        youtubeUrl: null,
        updatedAt: new Date().toISOString(),
      };

  return <LiveStatusForm initialData={initialData} />;
}
