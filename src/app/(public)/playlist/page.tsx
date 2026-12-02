import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ListVideo } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAllPlaylists } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Playlist Ceramah",
  description: truncateSeo(
    "Kumpulan playlist ceramah Kyai Kampung berdasarkan kategori tema Akhlak, Fiqih, Motivasi, dan lainnya.",
    160
  ),
};

export default async function PlaylistPage() {
  const t = await getTranslations("playlist");
  const playlists = await getAllPlaylists();

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {playlists.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center text-muted-foreground">
          {t("empty")}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">
          {playlists.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent text-accent-foreground">
                    <ListVideo className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <Badge variant="secondary">
                    {t("sermonCount", { count: item.sermonCount })}
                  </Badge>
                </div>
                <CardTitle>
                  <Link
                    href={`/playlist/${item.slug}`}
                    className="hover:text-primary"
                  >
                    {item.name}
                  </Link>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1">
                {item.description ? (
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
              </CardContent>

              <CardFooter>
                <Link
                  href={`/playlist/${item.slug}`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{t("viewPlaylist")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
