import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileDown, Headphones } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { YouTubeEmbedPlayer } from "@/components/site/youtube-embed-player";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { getSermonBySlug } from "@/lib/queries";
import { buildPageTitle, truncateSeo } from "@/lib/seo";
import { formatDateId } from "@/lib/utils";

interface CeramahDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CeramahDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sermon = await getSermonBySlug(slug);
  if (!sermon) {
    return { title: "Ceramah Tidak Ditemukan" };
  }

  const pageTitle = buildPageTitle(sermon.title);
  const description = truncateSeo(sermon.description, 160);
  const ogImage = sermon.youtubeId
    ? `https://i.ytimg.com/vi/${sermon.youtubeId}/hqdefault.jpg`
    : `${siteConfig.url}${siteConfig.hero.posterImage}`;

  return {
    title: { absolute: pageTitle },
    description,
    openGraph: {
      title: pageTitle,
      description,
      url: `${siteConfig.url}/ceramah/${sermon.slug}`,
      type: "video.other",
      images: [{ url: ogImage, alt: sermon.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },
  };
}

export default async function CeramahDetailPage({
  params,
}: CeramahDetailPageProps) {
  const { slug } = await params;
  const sermon = await getSermonBySlug(slug);

  if (!sermon) {
    notFound();
  }

  const t = await getTranslations("sermons");
  const tCommon = await getTranslations("common");

  return (
    <div className="container py-10 md:py-14">
      <div className="mb-6">
        <Link
          href="/ceramah"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{tCommon("backToList")}</span>
        </Link>
      </div>

      <article className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/playlist/${sermon.category.slug}`}>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {sermon.category.name}
              </Badge>
            </Link>
            <span className="text-sm text-muted-foreground">
              {t("publishedLabel")}: {formatDateId(sermon.publishedAt)}
            </span>
          </div>

          <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
            {sermon.title}
          </h1>
        </header>

        {/* Video player (youtube-nocookie on click) */}
        {sermon.youtubeId ? (
          <section aria-label={t("watchAndListen")}>
            <YouTubeEmbedPlayer
              youtubeId={sermon.youtubeId}
              title={sermon.title}
              playLabel={tCommon("playVideo")}
              priority
              className="rounded-xl shadow-card"
            />
          </section>
        ) : null}

        {/* Audio player */}
        {sermon.audioPath ? (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Headphones className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>{t("audioPlayerLabel")}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <audio
                controls
                preload="metadata"
                aria-label={`${t("audioPlayerLabel")}: ${sermon.title}`}
                className="w-full"
              >
                <source src={sermon.audioPath} />
              </audio>
            </CardContent>
          </Card>
        ) : null}

        {/* Download PDF (only if materialPath exists) */}
        {sermon.materialPath ? (
          <div>
            <Button asChild size="lg" variant="outline">
              <a href={sermon.materialPath} download>
                <FileDown className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>{t("pdfButton")}</span>
              </a>
            </Button>
          </div>
        ) : null}

        {/* Description */}
        <div className="max-w-reading space-y-4 border-t pt-6 text-foreground/90">
          <p className="whitespace-pre-line leading-relaxed">
            {sermon.description}
          </p>
        </div>

        <div className="border-t pt-6">
          <Button asChild variant="outline">
            <Link href={`/playlist/${sermon.category.slug}`}>
              <span>
                {t("relatedPlaylist", { category: sermon.category.name })}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}
