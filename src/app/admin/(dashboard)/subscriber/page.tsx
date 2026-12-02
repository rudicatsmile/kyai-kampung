import { SubscribersTable } from "@/components/admin/tables/subscribers-table";
import { prisma } from "@/lib/prisma";

export default async function AdminSubscriberPage() {
  const rows = await prisma.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  const subscribers = rows.map((item) => ({
    id: item.id,
    email: item.email,
    createdAt: item.createdAt.toISOString(),
  }));

  return <SubscribersTable subscribers={subscribers} />;
}
