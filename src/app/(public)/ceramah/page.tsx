import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { PaginationNav } from "@/components/site/pagination-nav";
import { SermonCard } from "@/components/site/sermon-card";
import { SermonSearchForm } from "@/components/site/sermon-search-form";
import { Button } from "@/components/ui/button";
import { getFilteredSermons } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";
import { cn, parsePageParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Koleksi Ceramah",
  description: truncateSeo(
    "Cari dan simak koleksi ceramah video YouTube dan rekaman audio Kyai Kampung berdasarkan tema kajian.",
    160
  ),
};

interface CeramahPageProps {
  searchParams: Promise<{ q?: string; tema?: string; halaman?: string }>;
}

export default async function CeramahPage({ searchParams }: CeramahPageProps) {
  const params = await searchParams;
  const page = parsePageParam(params.halaman);

  const t = await getTranslations("sermons");
  const tCommon = await getTranslations("common");

  const {
    categories,
    sermons,
    appliedQuery,
    queryTooShort,
    activeCategory,
  } = await getFilteredSermons({
    query: params.q,
    tema: params.tema,
    page,
  });

  function buildTopicHref(slug?: string) {
    const query = new URLSearchParams();
    if (slug) query.set("tema", slug);
    if (appliedQuery) query.set("q", appliedQuery);
    const qs = query.toString();
    return qs ? `/ceramah?${qs}` : "/ceramah";
  }

  const isFiltered = Boolean(appliedQuery || activeCategory);

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-8 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* Search & Topic Filter */}
      <div className="mb-10 space-y-5 rounded-xl border bg-card p-5 shadow-card md:p-6">
        <SermonSearchForm
          initialQuery={params.q ?? ""}
          activeTema={activeCategory?.slug}
        />

        {queryTooShort ? (
          <p role="status" aria-live="polite" className="text-sm text-warning">
            {t("searchMinHint")}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={buildTopicHref(undefined)}
            aria-current={!activeCategory ? "true" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium transition-colors",
              !activeCategory
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background text-foreground hover:bg-secondary"
            )}
          >
            {t("allTopics")}
          </Link>

          {categories.map((category) => {
            const active = activeCategory?.id === category.id;
            return (
              <Link
                key={category.id}
                href={buildTopicHref(category.slug)}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-md border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-background text-foreground hover:bg-secondary"
                )}
              >
                {category.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {sermons.items.length === 0 ? (
        <div className="space-y-4 rounded-lg border border-dashed bg-card p-10 text-center">
          <p className="text-muted-foreground">
            {isFiltered ? t("emptySearch") : t("emptyDefault")}
          </p>
          {isFiltered ? (
            <Button asChild variant="outline">
              <Link href="/ceramah">{tCommon("resetFilter")}</Link>
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sermons.items.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>

          <PaginationNav
            basePath="/ceramah"
            page={sermons.page}
            totalPages={sermons.totalPages}
            searchParams={{
              q: appliedQuery || undefined,
              tema: activeCategory?.slug,
            }}
          />
        </>
      )}
    </div>
  );
}
