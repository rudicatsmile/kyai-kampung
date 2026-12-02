import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PaginationNav } from "@/components/site/pagination-nav";
import { SermonCard } from "@/components/site/sermon-card";
import { Badge } from "@/components/ui/badge";
import { getPlaylistDetail } from "@/lib/queries";
import { buildPageTitle, truncateSeo } from "@/lib/seo";
import { parsePageParam } from "@/lib/utils";

interface PlaylistDetailPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ halaman?: string }>;
}

export async function generateMetadata({
  params,
}: PlaylistDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = await getPlaylistDetail(slug, 1);
  if (!detail) {
    return { title: "Playlist Tidak Ditemukan" };
  }
  return {
    title: { absolute: buildPageTitle(`Playlist ${detail.category.name}`) },
    description: truncateSeo(
      detail.category.description ||
        `Koleksi ceramah bertema ${detail.category.name} oleh Kyai Kampung.`,
      160
    ),
  };
}

export default async function PlaylistDetailPage({
  params,
  searchParams,
}: PlaylistDetailPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = parsePageParam(sp.halaman);

  const detail = await getPlaylistDetail(slug, page);
  if (!detail) {
    notFound();
  }

  const t = await getTranslations("playlist");
  const tCommon = await getTranslations("common");

  return (
    <div className="container py-10 md:py-14">
      <div className="mb-6">
        <Link
          href="/playlist"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{tCommon("backToList")}</span>
        </Link>
      </div>

      <header className="mb-10 max-w-reading space-y-3">
        <Badge variant="secondary">
          {t("sermonCount", { count: detail.sermons.totalItems })}
        </Badge>
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {detail.category.name}
        </h1>
        {detail.category.description ? (
          <p className="text-lg text-muted-foreground">
            {detail.category.description}
          </p>
        ) : null}
      </header>

      {detail.sermons.items.length === 0 ? (
        <div className="rounded-lg border border-dashed bg-card p-10 text-center text-muted-foreground">
          {t("emptyPlaylistSermons")}
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {detail.sermons.items.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>

          <PaginationNav
            basePath={`/playlist/${detail.category.slug}`}
            page={detail.sermons.page}
            totalPages={detail.sermons.totalPages}
          />
        </>
      )}
    </div>
  );
}
