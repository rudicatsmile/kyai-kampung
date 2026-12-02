import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { NeutralCoverPlaceholder } from "@/components/site/neutral-cover-placeholder";
import { PaginationNav } from "@/components/site/pagination-nav";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFilteredArticles } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";
import { cn, formatDateId, parsePageParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Artikel Dakwah",
  description: truncateSeo(
    "Kumpulan tulisan dan artikel dakwah ringan Kyai Kampung seputar akhlak, keluarga, ibadah, dan sosial.",
    160
  ),
};

interface ArtikelPageProps {
  searchParams: Promise<{
    kategori?: string;
    tag?: string;
    halaman?: string;
  }>;
}

export default async function ArtikelPage({ searchParams }: ArtikelPageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.halaman);
  const t = await getTranslations("articles");
  const tCommon = await getTranslations("common");

  const { categories, activeCategory, activeTag, articles } =
    await getFilteredArticles({
      kategori: params.kategori,
      tag: params.tag,
      page,
    });

  function buildFilterHref(nextKategori?: string, nextTag?: string) {
    const query = new URLSearchParams();
    if (nextKategori) query.set("kategori", nextKategori);
    if (nextTag) query.set("tag", nextTag);
    const qs = query.toString();
    return qs ? `/artikel?${qs}` : "/artikel";
  }

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-8 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* Category Filter */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={buildFilterHref(undefined, activeTag?.slug)}
            aria-current={!activeCategory ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium transition-colors",
              !activeCategory
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-card text-foreground hover:bg-secondary"
            )}
          >
            {t("allCategories")}
          </Link>
          {categories.map((category) => {
            const active = activeCategory?.id === category.id;
            return (
              <Link
                key={category.id}
                href={buildFilterHref(category.slug, activeTag?.slug)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-card text-foreground hover:bg-secondary"
                )}
              >
                {category.name}
              </Link>
            );
          })}
        </div>

        {(activeCategory || activeTag) && (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border bg-secondary/45 px-4 py-2.5 text-sm">
            {activeCategory ? (
              <Badge variant="secondary">
                {t("activeCategoryFilter", { name: activeCategory.name })}
              </Badge>
            ) : null}
            {activeTag ? (
              <Badge variant="secondary">
                {t("activeTagFilter", { name: activeTag.name })}
              </Badge>
            ) : null}
            <Link
              href="/artikel"
              className="ml-auto inline-flex min-h-9 items-center gap-1 font-medium text-primary hover:underline"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{t("clearFilter")}</span>
            </Link>
          </div>
        )}
      </div>

      {/* Article Grid (9 per page) */}
      {articles.items.length === 0 ? (
        <div className="space-y-4 rounded-lg border border-dashed bg-card p-10 text-center">
          <p className="text-muted-foreground">{t("empty")}</p>
          <Button asChild variant="outline">
            <Link href="/artikel">{t("clearFilter")}</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.items.map((article) => (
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
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                    <Link
                      href={buildFilterHref(article.category.slug, undefined)}
                    >
                      <Badge
                        variant="secondary"
                        className="hover:bg-accent hover:text-accent-foreground"
                      >
                        {article.category.name}
                      </Badge>
                    </Link>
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

                <CardContent className="flex-1 space-y-3">
                  <p className="line-clamp-3 text-sm text-foreground/85">
                    {article.excerpt}
                  </p>
                  {article.tags.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <Link
                          key={tag.id}
                          href={buildFilterHref(undefined, tag.slug)}
                        >
                          <Badge
                            variant="outline"
                            className="hover:border-primary hover:text-primary"
                          >
                            #{tag.name}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  ) : null}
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

          <PaginationNav
            basePath="/artikel"
            page={articles.page}
            totalPages={articles.totalPages}
            searchParams={{
              kategori: activeCategory?.slug,
              tag: activeTag?.slug,
            }}
          />
        </>
      )}
    </div>
  );
}
