import { InvitationsTable } from "@/components/admin/tables/invitations-table";
import { prisma } from "@/lib/prisma";

export default async function AdminUndanganPage() {
  const rows = await prisma.invitation.findMany({
    orderBy: { createdAt: "desc" },
  });

  const invitations = rows.map((item) => ({
    id: item.id,
    name: item.name,
    contact: item.contact,
    eventDate: item.eventDate.toISOString().slice(0, 10),
    location: item.location,
    createdAt: item.createdAt.toISOString(),
  }));

  return <InvitationsTable invitations={invitations} />;
}
