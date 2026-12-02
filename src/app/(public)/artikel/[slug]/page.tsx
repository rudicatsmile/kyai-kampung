import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/site/json-ld";
import { MarkdownArticle } from "@/components/site/markdown-article";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/config/site";
import { getArticleBySlug } from "@/lib/queries";
import { buildArticleJsonLd, buildPageTitle, truncateSeo } from "@/lib/seo";
import { formatDateId } from "@/lib/utils";

interface ArtikelDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArtikelDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  const pageTitle = buildPageTitle(article.title);
  const description = truncateSeo(article.excerpt, 160);
  const ogImage = article.coverPath
    ? `${siteConfig.url}${article.coverPath}`
    : `${siteConfig.url}${siteConfig.hero.posterImage}`;

  return {
    title: { absolute: pageTitle },
    description,
    openGraph: {
      title: pageTitle,
      description,
      url: `${siteConfig.url}/artikel/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      images: [{ url: ogImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [ogImage],
    },
  };
}

export default async function ArtikelDetailPage({
  params,
}: ArtikelDetailPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const t = await getTranslations("articles");
  const tCommon = await getTranslations("common");

  return (
    <div className="container py-10 md:py-14">
      <JsonLd
        data={buildArticleJsonLd({
          title: article.title,
          excerpt: article.excerpt,
          slug: article.slug,
          coverPath: article.coverPath,
          publishedAt: article.publishedAt,
          updatedAt: article.updatedAt,
          categoryName: article.category.name,
        })}
      />
      <div className="mb-6">
        <Link
          href="/artikel"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{tCommon("backToList")}</span>
        </Link>
      </div>

      <article className="mx-auto max-w-reading space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link href={`/artikel?kategori=${article.category.slug}`}>
              <Badge variant="secondary" className="px-3 py-1 text-sm">
                {article.category.name}
              </Badge>
            </Link>
            <span className="text-sm text-muted-foreground">
              {t("publishedLabel")}: {formatDateId(article.publishedAt)}
            </span>
          </div>

          <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
            {article.title}
          </h1>

          <p className="text-lg text-muted-foreground">{article.excerpt}</p>
        </header>

        {article.coverPath ? (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border bg-secondary shadow-card">
            <Image
              src={article.coverPath}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 720px"
              className="object-cover"
            />
          </div>
        ) : null}

        <MarkdownArticle content={article.content} />

        {article.tags.length > 0 ? (
          <footer className="border-t pt-6">
            <p className="mb-3 text-sm font-medium text-muted-foreground">
              {t("tagsLabel")}
            </p>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link key={tag.id} href={`/artikel?tag=${tag.slug}`}>
                  <Badge
                    variant="outline"
                    className="px-3 py-1 text-sm hover:border-primary hover:text-primary"
                  >
                    #{tag.name}
                  </Badge>
                </Link>
              ))}
            </div>
          </footer>
        ) : null}
      </article>
    </div>
  );
}
