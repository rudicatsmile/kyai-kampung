import { profilConfig } from "@/config/profil";
import { siteConfig } from "@/config/site";

export function truncateSeo(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, Math.max(0, maxLength - 3)).trimEnd()}...`;
}

export function buildPageTitle(pageTitle: string): string {
  const suffix = ` | ${siteConfig.name}`;
  if (pageTitle.length + suffix.length <= 60) {
    return `${pageTitle}${suffix}`;
  }
  return truncateSeo(pageTitle, 60);
}

export function buildPersonJsonLd(
  profile?: {
    fullName: string;
    nickname: string;
    portraitPath: string | null;
  },
  socialLinks?: Array<{ url: string }>,
  description?: string
) {
  const name = profile?.fullName ?? profilConfig.fullName;
  const alternateName = profile?.nickname ?? profilConfig.nickname;
  const portrait = profile?.portraitPath ?? profilConfig.portraitImage;
  const sameAs = socialLinks
    ? socialLinks.map((link) => link.url)
    : siteConfig.socialLinks.map((link) => link.url);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    alternateName,
    jobTitle: "Penceramah",
    description: description || siteConfig.tagline,
    url: siteConfig.url,
    ...(portrait ? { image: `${siteConfig.url}${portrait}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildArticleJsonLd(article: {
  title: string;
  excerpt: string;
  slug: string;
  coverPath: string | null;
  publishedAt: string;
  updatedAt: string;
  categoryName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    articleSection: article.categoryName,
    mainEntityOfPage: `${siteConfig.url}/artikel/${article.slug}`,
    author: {
      "@type": "Person",
      name: profilConfig.fullName,
      alternateName: profilConfig.nickname,
    },
    ...(article.coverPath
      ? { image: [`${siteConfig.url}${article.coverPath}`] }
      : {}),
  };
}
