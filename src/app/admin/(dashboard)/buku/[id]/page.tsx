import { notFound } from "next/navigation";
import { BookForm } from "@/components/admin/forms/book-form";
import { prisma } from "@/lib/prisma";

export default async function AdminBukuEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id)) notFound();

  const row = await prisma.book.findUnique({ where: { id } });
  if (!row) notFound();

  return (
    <BookForm
      initialData={{
        id: row.id,
        title: row.title,
        year: row.year,
        description: row.description,
        coverPath: row.coverPath,
        createdAt: row.createdAt.toISOString(),
      }}
    />
  );
}
