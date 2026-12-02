import { TestimonialsTable } from "@/components/admin/tables/testimonials-table";
import { prisma } from "@/lib/prisma";

export default async function AdminTestimoniPage() {
  const rows = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
  });

  const testimonials = rows.map((item) => ({
    id: item.id,
    name: item.name,
    origin: item.origin,
    message: item.message,
    createdAt: item.createdAt.toISOString(),
  }));

  return <TestimonialsTable testimonials={testimonials} />;
}
