import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  FileText,
  Headphones,
  MapPin,
  Play,
  Quote,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { HomeHero } from "@/components/site/home-hero";
import { JsonLd } from "@/components/site/json-ld";
import { NeutralCoverPlaceholder } from "@/components/site/neutral-cover-placeholder";
import { SermonThumbnail } from "@/components/site/sermon-thumbnail";
import { SocialIcon } from "@/components/site/social-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import {
  getHomeHighlights,
  getPublicHomeSettings,
  getPublicProfile,
  getPublicSiteContact,
  getPublicSocialLinks,
} from "@/lib/queries";
import { buildPersonJsonLd, truncateSeo } from "@/lib/seo";
import { formatDateId, formatDateTimeWib } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const homeSettings = await getPublicHomeSettings();
  const ogImage = homeSettings.heroPosterPath
    ? `${siteConfig.url}${homeSettings.heroPosterPath}`
    : `${siteConfig.url}${siteConfig.hero.posterImage}`;
  const safeTitle = truncateSeo(homeSettings.seoTitle, 60);
  const safeDescription = truncateSeo(homeSettings.seoDescription, 160);

  return {
    title: {
      absolute: safeTitle,
    },
    description: safeDescription,
    openGraph: {
      title: homeSettings.seoTitle,
      description: safeDescription,
      url: siteConfig.url,
      siteName: siteConfig.name,
      type: "website",
      locale: "id_ID",
      images: [
        {
          url: ogImage,
          alt: homeSettings.heroPosterAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: homeSettings.seoTitle,
      description: safeDescription,
      images: [ogImage],
    },
  };
}

export default async function HomePage() {
  const [tHome, tCommon, tFooter] = await Promise.all([
    getTranslations("home"),
    getTranslations("common"),
    getTranslations("footer"),
  ]);

  const [
    homeSettings,
    { latestSermons, upcomingEvents, latestArticles, latestTestimonials },
    profile,
    siteContact,
    socialLinks,
  ] = await Promise.all([
    getPublicHomeSettings(),
    getHomeHighlights(),
    getPublicProfile(),
    getPublicSiteContact(),
    getPublicSocialLinks(),
  ]);

  const featuredSermon = latestSermons[0];
  const secondarySermons = latestSermons.slice(1, 3);

  return (
    <div>
      <JsonLd data={buildPersonJsonLd(profile, socialLinks, siteContact.footerTagline)} />
      <HomeHero
        type={homeSettings.heroType === "PHOTO" ? "photo" : "video"}
        greeting={homeSettings.heroGreeting}
        heading={homeSettings.heroHeading}
        tagline={homeSettings.heroTagline}
        posterImage={homeSettings.heroPosterPath}
        posterAlt={homeSettings.heroPosterAlt}
        youtubeId={homeSettings.heroYoutubeId}
        videoTitle={homeSettings.heroVideoTitle}
        playVideoLabel={tHome("heroPlayVideo")}
        inviteCtaLabel={tHome("heroInviteCta")}
        browseSermonsLabel={tHome("heroBrowseSermons")}
        neutralPlaceholderLabel={tCommon("neutralPlaceholder")}
      />

      {/* Highlight 1: 3 Ceramah Terbaru (asimetris: 1 besar + 2 kecil) */}
      {homeSettings.showSermons ? (
      <section className="container py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-serif text-heading-2 font-bold">
              {homeSettings.sermonsTitle}
            </h2>
            {homeSettings.sermonsSubtitle ? (
              <p className="max-w-reading text-muted-foreground">
                {homeSettings.sermonsSubtitle}
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline">
            <Link href="/ceramah">
              <span>{tHome("viewAllSermons")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {latestSermons.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {tHome("emptySermons")}
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {featuredSermon ? (
              <Card className="flex flex-col overflow-hidden lg:col-span-7">
                <Link
                  href={`/ceramah/${featuredSermon.slug}`}
                  className="group relative block aspect-video w-full overflow-hidden bg-brand-900"
                >
                  <SermonThumbnail
                    youtubeId={featuredSermon.youtubeId}
                    title={featuredSermon.title}
                    audioFallbackLabel={tCommon("audioFormat")}
                    videoFallbackLabel={tCommon("videoFormat")}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </Link>
                <CardHeader className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="secondary">{featuredSermon.category.name}</Badge>
                    {featuredSermon.youtubeId ? (
                      <Badge variant="outline">
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>{tCommon("videoFormat")}</span>
                      </Badge>
                    ) : null}
                    {featuredSermon.audioPath ? (
                      <Badge variant="outline">
                        <Headphones className="h-3 w-3" aria-hidden="true" />
                        <span>{tCommon("audioFormat")}</span>
                      </Badge>
                    ) : null}
                    {featuredSermon.materialPath ? (
                      <Badge variant="outline">
                        <FileText className="h-3 w-3" aria-hidden="true" />
                        <span>{tCommon("pdfAvailable")}</span>
                      </Badge>
                    ) : null}
                  </div>
                  <CardTitle className="text-2xl">
                    <Link
                      href={`/ceramah/${featuredSermon.slug}`}
                      className="hover:text-primary"
                    >
                      {featuredSermon.title}
                    </Link>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {formatDateId(featuredSermon.publishedAt)}
                  </p>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="line-clamp-3 text-foreground/85">
                    {featuredSermon.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/ceramah/${featuredSermon.slug}`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>
                      {featuredSermon.youtubeId
                        ? tCommon("watchVideo")
                        : tCommon("listenAudio")}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardFooter>
              </Card>
            ) : null}

            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondarySermons.map((sermon) => (
                <Card key={sermon.id} className="flex flex-1 flex-col justify-between">
                  <CardHeader className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary">{sermon.category.name}</Badge>
                      {sermon.youtubeId ? (
                        <Badge variant="outline">
                          <Play className="h-3 w-3" aria-hidden="true" />
                          <span>{tCommon("videoFormat")}</span>
                        </Badge>
                      ) : null}
                      {sermon.audioPath ? (
                        <Badge variant="outline">
                          <Headphones className="h-3 w-3" aria-hidden="true" />
                          <span>{tCommon("audioFormat")}</span>
                        </Badge>
                      ) : null}
                    </div>
                    <CardTitle>
                      <Link
                        href={`/ceramah/${sermon.slug}`}
                        className="hover:text-primary"
                      >
                        {sermon.title}
                      </Link>
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {formatDateId(sermon.publishedAt)}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="line-clamp-2 text-sm text-foreground/85">
                      {sermon.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Link
                      href={`/ceramah/${sermon.slug}`}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      <span>
                        {sermon.youtubeId
                          ? tCommon("watchVideo")
                          : tCommon("listenAudio")}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </section>
      ) : null}

      {/* Highlight 2: 3 Jadwal Terdekat (daftar tanpa kartu) */}
      {homeSettings.showEvents ? (
      <section className="border-y bg-card/60 py-12 md:py-16">
        <div className="container">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-serif text-heading-2 font-bold">
                {homeSettings.eventsTitle}
              </h2>
              {homeSettings.eventsSubtitle ? (
                <p className="max-w-reading text-muted-foreground">
                  {homeSettings.eventsSubtitle}
                </p>
              ) : null}
            </div>
            <Button asChild variant="outline">
              <Link href="/jadwal">
                <span>{tHome("viewAllSchedule")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-background p-8 text-center text-muted-foreground">
              {tHome("emptySchedule")}
            </div>
          ) : (
            <ul className="divide-y border-y">
              {upcomingEvents.map((event) => (
                <li
                  key={event.id}
                  className="grid gap-3 py-5 md:grid-cols-12 md:items-center md:gap-6"
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary md:col-span-4">
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formatDateTimeWib(event.startAt)}</span>
                  </div>
                  <div className="space-y-1 md:col-span-5">
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {event.title}
                    </h3>
                    {event.description ? (
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-foreground/85 md:col-span-3 md:justify-end md:text-right">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-primary md:order-2"
                      aria-hidden="true"
                    />
                    <span>
                      {event.venue}, {event.city}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      ) : null}

      {/* Highlight 3: 3 Artikel Terbaru (kartu dengan sampul nyata) */}
      {homeSettings.showArticles ? (
      <section className="container py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h2 className="font-serif text-heading-2 font-bold">
              {homeSettings.articlesTitle}
            </h2>
            {homeSettings.articlesSubtitle ? (
              <p className="max-w-reading text-muted-foreground">
                {homeSettings.articlesSubtitle}
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline">
            <Link href="/artikel">
              <span>{tHome("viewAllArticles")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {latestArticles.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {tHome("emptyArticles")}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {latestArticles.map((article) => (
              <Card key={article.id} className="flex flex-col overflow-hidden">
                <Link
                  href={`/artikel/${article.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-secondary"
                >
                  {article.coverPath ? (
                    <Image
                      src={article.coverPath}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 hover:scale-105"
                    />
                  ) : (
                    <NeutralCoverPlaceholder
                      label={tCommon("neutralPlaceholder")}
                      className="h-full w-full border-0"
                    />
                  )}
                </Link>
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{article.category.name}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDateId(article.publishedAt)}
                    </span>
                  </div>
                  <CardTitle>
                    <Link
                      href={`/artikel/${article.slug}`}
                      className="hover:text-primary"
                    >
                      {article.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="line-clamp-3 text-sm text-foreground/85">
                    {article.excerpt}
                  </p>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/artikel/${article.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    <span>{tCommon("readMore")}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </section>
      ) : null}

      {/* Highlight 4: 3 Testimoni Terbaru */}
      {homeSettings.showTestimonials ? (
      <section className="border-t bg-secondary/25 py-12 md:py-16">
        <div className="container">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-serif text-heading-2 font-bold">
                {homeSettings.testimonialsTitle}
              </h2>
              {homeSettings.testimonialsSubtitle ? (
                <p className="max-w-reading text-muted-foreground">
                  {homeSettings.testimonialsSubtitle}
                </p>
              ) : null}
            </div>
            <Button asChild variant="outline">
              <Link href="/testimoni">
                <span>{tHome("viewAllTestimonials")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {latestTestimonials.length === 0 ? (
            <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
              {tHome("emptyTestimonials")}
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {latestTestimonials.map((item) => (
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
          )}
        </div>
      </section>
      ) : null}

      {/* Tautan Media Sosial */}
      {homeSettings.showSocial ? (
      <section className="container py-12 md:py-14">
        <div className="rounded-xl border bg-card p-6 shadow-card md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1.5">
              <h2 className="font-serif text-heading-3 font-bold">
                {homeSettings.socialTitle}
              </h2>
              {homeSettings.socialSubtitle ? (
                <p className="max-w-reading text-sm text-muted-foreground">
                  {homeSettings.socialSubtitle}
                </p>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-3">
              {socialLinks.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {tFooter("socialEmpty")}
                </p>
              ) : (
                socialLinks.map((social) => (
                  <Button key={social.id} asChild variant="outline">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={tFooter("visitSocial", { name: social.name })}
                    >
                      <SocialIcon name={social.icon} className="h-4 w-4 text-primary" />
                      <span>{social.name}</span>
                    </a>
                  </Button>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
      ) : null}
    </div>
  );
}
