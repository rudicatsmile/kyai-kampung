import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/forms/testimonial-form";
import { prisma } from "@/lib/prisma";

export default async function AdminTestimoniEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const row = await prisma.testimonial.findUnique({ where: { id } });
  if (!row) notFound();

  return (
    <TestimonialForm
      initialData={{
        id: row.id,
        name: row.name,
        origin: row.origin,
        message: row.message,
        createdAt: row.createdAt.toISOString(),
      }}
    />
  );
}
