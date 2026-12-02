import { notFound } from "next/navigation";
import { EventForm } from "@/components/admin/forms/event-form";
import { prisma } from "@/lib/prisma";

export default async function AdminJadwalEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const row = await prisma.event.findUnique({ where: { id } });
  if (!row) notFound();

  return (
    <EventForm
      initialData={{
        id: row.id,
        title: row.title,
        startAt: row.startAt.toISOString(),
        venue: row.venue,
        city: row.city,
        description: row.description,
        createdAt: row.createdAt.toISOString(),
        updatedAt: row.updatedAt.toISOString(),
      }}
    />
  );
}
