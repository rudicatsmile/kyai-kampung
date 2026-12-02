import { EventsTable } from "@/components/admin/tables/events-table";
import { prisma } from "@/lib/prisma";

export default async function AdminJadwalPage() {
  const rows = await prisma.event.findMany({
    orderBy: { startAt: "desc" },
  });

  const events = rows.map((event) => ({
    id: event.id,
    title: event.title,
    startAt: event.startAt.toISOString(),
    venue: event.venue,
    city: event.city,
    description: event.description,
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  }));

  return <EventsTable events={events} />;
}
