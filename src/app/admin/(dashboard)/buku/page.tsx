import { BooksTable } from "@/components/admin/tables/books-table";
import { prisma } from "@/lib/prisma";

export default async function AdminBukuPage() {
  const rows = await prisma.book.findMany({
    orderBy: [{ year: "desc" }, { createdAt: "desc" }],
  });

  const books = rows.map((book) => ({
    id: book.id,
    title: book.title,
    year: book.year,
    description: book.description,
    coverPath: book.coverPath,
    createdAt: book.createdAt.toISOString(),
  }));

  return <BooksTable books={books} />;
}
