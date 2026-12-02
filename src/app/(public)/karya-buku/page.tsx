import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { NeutralCoverPlaceholder } from "@/components/site/neutral-cover-placeholder";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAllBooks } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Karya dan Buku",
  description: truncateSeo(
    "Daftar buku dan karya tulis dakwah Kyai Kampung sebagai bahan bacaan keluarga dan majelis taklim.",
    160
  ),
};

export default async function KaryaBukuPage() {
  const t = await getTranslations("books");
  const tCommon = await getTranslations("common");
  const books = await getAllBooks();

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {books.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center text-muted-foreground">
          {t("empty")}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <Card key={book.id} className="flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                {book.coverPath ? (
                  <Image
                    src={book.coverPath}
                    alt={book.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                ) : (
                  <NeutralCoverPlaceholder
                    label={tCommon("neutralPlaceholder")}
                    variant="book"
                    className="h-full w-full border-0"
                  />
                )}
              </div>

              <CardHeader className="space-y-2">
                {book.year ? (
                  <div>
                    <Badge variant="secondary">
                      {t("yearLabel")}: {book.year}
                    </Badge>
                  </div>
                ) : null}
                <CardTitle>{book.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-sm leading-relaxed text-foreground/85">
                  {book.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
