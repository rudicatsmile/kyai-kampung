import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PaginationNav } from "@/components/site/pagination-nav";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { getPaginatedTestimonials } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";
import { parsePageParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Testimoni Jamaah",
  description: truncateSeo(
    "Kata dan kesan jamaah serta pengurus masjid setelah mengikuti kajian bersama Kyai Kampung.",
    160
  ),
};

interface TestimoniPageProps {
  searchParams: Promise<{ halaman?: string }>;
}

export default async function TestimoniPage({
  searchParams,
}: TestimoniPageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.halaman);
  const t = await getTranslations("testimonials");

  const testimonials = await getPaginatedTestimonials(page);

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {testimonials.items.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center text-muted-foreground">
          {t("empty")}
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.items.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between">
                <CardHeader>
                  <Quote
                    className="h-6 w-6 text-primary/70"
                    aria-hidden="true"
                  />
                </CardHeader>
                <CardContent className="flex-1">
                  <blockquote className="text-foreground/90">
                    &ldquo;{item.message}&rdquo;
                  </blockquote>
                </CardContent>
                <CardFooter className="flex-col items-start gap-0.5 border-t pt-4">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">{item.origin}</p>
                </CardFooter>
              </Card>
            ))}
          </div>

          <PaginationNav
            basePath="/testimoni"
            page={testimonials.page}
            totalPages={testimonials.totalPages}
          />
        </>
      )}
    </div>
  );
}
