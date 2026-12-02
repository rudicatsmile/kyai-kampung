import { unstable_cache } from "next/cache";
import { profilConfig } from "@/config/profil";
import { siteConfig } from "@/config/site";
import { prisma } from "@/lib/prisma";
import { getTodayStartWib } from "@/lib/utils";
import { splitBiographyParagraphs } from "@/lib/validations/profile";
import {
  normalizeSocialIcon,
  type SocialIconName,
} from "@/lib/validations/site-settings";

export interface PublicSermonCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;
}

export interface PublicSermon {
  id: number;
  title: string;
  slug: string;
  description: string;
  youtubeId: string | null;
  audioPath: string | null;
  materialPath: string | null;
  categoryId: number;
  category: PublicSermonCategory;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicEvent {
  id: number;
  title: string;
  startAt: string;
  venue: string;
  city: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PublicArticleCategory {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
}

export interface PublicTag {
  id: number;
  name: string;
  slug: string;
}

export interface PublicArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverPath: string | null;
  categoryId: number;
  category: PublicArticleCategory;
  tags: PublicTag[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicGalleryItem {
  id: number;
  type: "PHOTO" | "VIDEO";
  title: string;
  caption: string | null;
  imagePath: string | null;
  youtubeId: string | null;
  createdAt: string;
}

export interface PublicTestimonial {
  id: number;
  name: string;
  origin: string;
  message: string;
  createdAt: string;
}

export interface PublicBook {
  id: number;
  title: string;
  year: number | null;
  description: string;
  coverPath: string | null;
  createdAt: string;
}

export interface PublicLiveStatus {
  id: number;
  isLive: boolean;
  title: string | null;
  youtubeUrl: string | null;
  updatedAt: string;
}

export interface PlaylistSummary extends PublicSermonCategory {
  sermonCount: number;
}

function mapCategory(cat: {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  createdAt: Date;
}): PublicSermonCategory {
  return {
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    description: cat.description,
    createdAt: cat.createdAt.toISOString(),
  };
}

function mapSermon(sermon: {
  id: number;
  title: string;
  slug: string;
  description: string;
  youtubeId: string | null;
  audioPath: string | null;
  materialPath: string | null;
  categoryId: number;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    createdAt: Date;
  };
}): PublicSermon {
  return {
    id: sermon.id,
    title: sermon.title,
    slug: sermon.slug,
    description: sermon.description,
    youtubeId: sermon.youtubeId,
    audioPath: sermon.audioPath,
    materialPath: sermon.materialPath,
    categoryId: sermon.categoryId,
    category: mapCategory(sermon.category),
    publishedAt: sermon.publishedAt.toISOString(),
    createdAt: sermon.createdAt.toISOString(),
    updatedAt: sermon.updatedAt.toISOString(),
  };
}

function mapEvent(event: {
  id: number;
  title: string;
  startAt: Date;
  venue: string;
  city: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}): PublicEvent {
  return {
    id: event.id,
    title: event.title,
    startAt: event.startAt.toISOString(),
    venue: event.venue,
    city: event.city,
    description: event.description,
    createdAt: event.createdAt.toISOString(),
    updatedAt: event.updatedAt.toISOString(),
  };
}

function mapArticle(article: {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverPath: string | null;
  categoryId: number;
  publishedAt: Date;
  createdAt: Date;
  updatedAt: Date;
  category: {
    id: number;
    name: string;
    slug: string;
    createdAt: Date;
  };
  tags: {
    id: number;
    name: string;
    slug: string;
  }[];
}): PublicArticle {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    content: article.content,
    coverPath: article.coverPath,
    categoryId: article.categoryId,
    category: {
      id: article.category.id,
      name: article.category.name,
      slug: article.category.slug,
      createdAt: article.category.createdAt.toISOString(),
    },
    tags: article.tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
    publishedAt: article.publishedAt.toISOString(),
    createdAt: article.createdAt.toISOString(),
    updatedAt: article.updatedAt.toISOString(),
  };
}

export const getPublicLiveStatus = unstable_cache(
  async (): Promise<PublicLiveStatus> => {
    try {
      const row = await prisma.liveStatus.findUnique({ where: { id: 1 } });
      if (!row) {
        return {
          id: 1,
          isLive: false,
          title: null,
          youtubeUrl: null,
          updatedAt: new Date(0).toISOString(),
        };
      }
      return {
        id: row.id,
        isLive: row.isLive,
        title: row.title,
        youtubeUrl: row.youtubeUrl,
        updatedAt: row.updatedAt.toISOString(),
      };
    } catch {
      return {
        id: 1,
        isLive: false,
        title: null,
        youtubeUrl: null,
        updatedAt: new Date(0).toISOString(),
      };
    }
  },
  ["public-live-status"],
  { revalidate: 60, tags: ["live-status"] }
);

export const hasPublishedBooks = unstable_cache(
  async (): Promise<boolean> => {
    try {
      const count = await prisma.book.count();
      return count > 0;
    } catch {
      return false;
    }
  },
  ["public-has-books"],
  { revalidate: 60, tags: ["books"] }
);

export const getHomeHighlights = unstable_cache(
  async () => {
    const todayStart = getTodayStartWib();
    let featuredSermonId: number | null = null;
    try {
      const homeRow = await prisma.homePageSettings.findUnique({
        where: { id: 1 },
        select: { featuredSermonId: true },
      });
      featuredSermonId = homeRow?.featuredSermonId ?? null;
    } catch {
      featuredSermonId = null;
    }

    const featuredSermonRow = featuredSermonId
      ? await prisma.sermon.findUnique({
          where: { id: featuredSermonId },
          include: { category: true },
        })
      : null;

    const [otherSermons, events, articles, testimonials] = await Promise.all([
      prisma.sermon.findMany({
        where: featuredSermonRow ? { id: { not: featuredSermonRow.id } } : undefined,
        orderBy: { publishedAt: "desc" },
        take: featuredSermonRow ? 2 : 3,
        include: { category: true },
      }),
      prisma.event.findMany({
        where: { startAt: { gte: todayStart } },
        orderBy: { startAt: "asc" },
        take: 3,
      }),
      prisma.article.findMany({
        orderBy: { publishedAt: "desc" },
        take: 3,
        include: { category: true, tags: true },
      }),
      prisma.testimonial.findMany({
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
    ]);

    const sermons = featuredSermonRow
      ? [featuredSermonRow, ...otherSermons]
      : otherSermons;

    return {
      latestSermons: sermons.map(mapSermon),
      upcomingEvents: events.map(mapEvent),
      latestArticles: articles.map(mapArticle),
      latestTestimonials: testimonials.map((item) => ({
        id: item.id,
        name: item.name,
        origin: item.origin,
        message: item.message,
        createdAt: item.createdAt.toISOString(),
      })),
    };
  },
  ["public-home-highlights"],
  {
    revalidate: 60,
    tags: ["sermons", "events", "articles", "testimonials", "home-settings"],
  }
);

export async function getGallerySections(photoPage: number, videoPage: number) {
  const pageSize = 12;

  const [photoCount, videoCount] = await Promise.all([
    prisma.galleryItem.count({ where: { type: "PHOTO" } }),
    prisma.galleryItem.count({ where: { type: "VIDEO" } }),
  ]);

  const photoTotalPages = Math.max(1, Math.ceil(photoCount / pageSize));
  const safePhotoPage = Math.min(Math.max(1, photoPage), photoTotalPages);

  const videoTotalPages = Math.max(1, Math.ceil(videoCount / pageSize));
  const safeVideoPage = Math.min(Math.max(1, videoPage), videoTotalPages);

  const [photoRows, videoRows] = await Promise.all([
    prisma.galleryItem.findMany({
      where: { type: "PHOTO" },
      orderBy: { createdAt: "desc" },
      skip: (safePhotoPage - 1) * pageSize,
      take: pageSize,
    }),
    prisma.galleryItem.findMany({
      where: { type: "VIDEO" },
      orderBy: { createdAt: "desc" },
      skip: (safeVideoPage - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  const mapRow = (item: {
    id: number;
    type: "PHOTO" | "VIDEO";
    title: string;
    caption: string | null;
    imagePath: string | null;
    youtubeId: string | null;
    createdAt: Date;
  }): PublicGalleryItem => ({
    id: item.id,
    type: item.type,
    title: item.title,
    caption: item.caption,
    imagePath: item.imagePath,
    youtubeId: item.youtubeId,
    createdAt: item.createdAt.toISOString(),
  });

  return {
    photos: {
      items: photoRows.map(mapRow),
      page: safePhotoPage,
      pageSize,
      totalItems: photoCount,
      totalPages: photoTotalPages,
    },
    videos: {
      items: videoRows.map(mapRow),
      page: safeVideoPage,
      pageSize,
      totalItems: videoCount,
      totalPages: videoTotalPages,
    },
  };
}

export async function getScheduleSections(archivePage: number) {
  const pageSize = 10;
  const todayStart = getTodayStartWib();

  const [upcomingRows, archiveCount] = await Promise.all([
    prisma.event.findMany({
      where: { startAt: { gte: todayStart } },
      orderBy: { startAt: "asc" },
    }),
    prisma.event.count({ where: { startAt: { lt: todayStart } } }),
  ]);

  const archiveTotalPages = Math.max(1, Math.ceil(archiveCount / pageSize));
  const safeArchivePage = Math.min(Math.max(1, archivePage), archiveTotalPages);

  const archiveRows = await prisma.event.findMany({
    where: { startAt: { lt: todayStart } },
    orderBy: { startAt: "desc" },
    skip: (safeArchivePage - 1) * pageSize,
    take: pageSize,
  });

  return {
    upcoming: upcomingRows.map(mapEvent),
    archive: {
      items: archiveRows.map(mapEvent),
      page: safeArchivePage,
      pageSize,
      totalItems: archiveCount,
      totalPages: archiveTotalPages,
    },
  };
}

export async function getFilteredSermons(params: {
  query?: string;
  tema?: string;
  page?: number;
}) {
  const pageSize = 12;
  const rawQuery = (params.query ?? "").trim();
  const queryTooShort = rawQuery.length === 1;
  const appliedQuery = rawQuery.length >= 2 ? rawQuery : "";

  const categories = await prisma.sermonCategory.findMany({
    orderBy: { id: "asc" },
  });

  const activeCategory = params.tema
    ? categories.find((c) => c.slug === params.tema) ?? null
    : null;

  const where = {
    ...(activeCategory ? { categoryId: activeCategory.id } : {}),
    ...(appliedQuery
      ? {
          OR: [
            { title: { contains: appliedQuery } },
            { description: { contains: appliedQuery } },
            { category: { name: { contains: appliedQuery } } },
          ],
        }
      : {}),
  };

  const totalItems = await prisma.sermon.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, params.page ?? 1), totalPages);

  const rows = await prisma.sermon.findMany({
    where,
    include: { category: true },
    orderBy: { publishedAt: "desc" },
    skip: (safePage - 1) * pageSize,
    take: pageSize,
  });

  return {
    categories: categories.map(mapCategory),
    sermons: {
      items: rows.map(mapSermon),
      page: safePage,
      pageSize,
      totalItems,
      totalPages,
    },
    appliedQuery,
    queryTooShort,
    activeCategory: activeCategory ? mapCategory(activeCategory) : null,
  };
}

export async function getSermonBySlug(slug: string): Promise<PublicSermon | null> {
  const row = await prisma.sermon.findUnique({
    where: { slug },
    include: { category: true },
  });
  return row ? mapSermon(row) : null;
}

export async function getAllPlaylists(): Promise<PlaylistSummary[]> {
  const rows = await prisma.sermonCategory.findMany({
    include: {
      _count: { select: { sermons: true } },
    },
    orderBy: { id: "asc" },
  });

  return rows.map((cat) => ({
    ...mapCategory(cat),
    sermonCount: cat._count.sermons,
  }));
}

export async function getPlaylistDetail(slug: string, page: number) {
  const pageSize = 12;
  const category = await prisma.sermonCategory.findUnique({
    where: { slug },
  });
  if (!category) return null;

  const totalItems = await prisma.sermon.count({
    where: { categoryId: category.id },
  });
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  const rows = await prisma.sermon.findMany({
    where: { categoryId: category.id },
    include: { category: true },
    orderBy: { publishedAt: "desc" },
    skip: (safePage - 1) * pageSize,
    take: pageSize,
  });

  return {
    category: mapCategory(category),
    sermons: {
      items: rows.map(mapSermon),
      page: safePage,
      pageSize,
      totalItems,
      totalPages,
    },
  };
}

export async function getFilteredArticles(params: {
  kategori?: string;
  tag?: string;
  page?: number;
}) {
  const pageSize = 9;
  const [categories, tags] = await Promise.all([
    prisma.articleCategory.findMany({ orderBy: { id: "asc" } }),
    prisma.tag.findMany({ orderBy: { name: "asc" } }),
  ]);

  const activeCategory = params.kategori
    ? categories.find((c) => c.slug === params.kategori) ?? null
    : null;
  const activeTag = params.tag
    ? tags.find((t) => t.slug === params.tag) ?? null
    : null;

  const where = {
    ...(activeCategory ? { categoryId: activeCategory.id } : {}),
    ...(activeTag ? { tags: { some: { id: activeTag.id } } } : {}),
  };

  const totalItems = await prisma.article.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, params.page ?? 1), totalPages);

  const rows = await prisma.article.findMany({
    where,
    include: { category: true, tags: true },
    orderBy: { publishedAt: "desc" },
    skip: (safePage - 1) * pageSize,
    take: pageSize,
  });

  return {
    categories: categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      createdAt: c.createdAt.toISOString(),
    })),
    tags: tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug })),
    activeCategory: activeCategory
      ? {
          id: activeCategory.id,
          name: activeCategory.name,
          slug: activeCategory.slug,
          createdAt: activeCategory.createdAt.toISOString(),
        }
      : null,
    activeTag: activeTag
      ? { id: activeTag.id, name: activeTag.name, slug: activeTag.slug }
      : null,
    articles: {
      items: rows.map(mapArticle),
      page: safePage,
      pageSize,
      totalItems,
      totalPages,
    },
  };
}

export async function getArticleBySlug(slug: string): Promise<PublicArticle | null> {
  const row = await prisma.article.findUnique({
    where: { slug },
    include: { category: true, tags: true },
  });
  return row ? mapArticle(row) : null;
}

export async function getPaginatedTestimonials(page: number) {
  const pageSize = 12;
  const totalItems = await prisma.testimonial.count();
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);

  const rows = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
    skip: (safePage - 1) * pageSize,
    take: pageSize,
  });

  return {
    items: rows.map((item) => ({
      id: item.id,
      name: item.name,
      origin: item.origin,
      message: item.message,
      createdAt: item.createdAt.toISOString(),
    })),
    page: safePage,
    pageSize,
    totalItems,
    totalPages,
  };
}

export const getAllBooks = unstable_cache(
  async (): Promise<PublicBook[]> => {
    const rows = await prisma.book.findMany({
      orderBy: [{ year: "desc" }, { createdAt: "desc" }],
    });

    return rows.map((book) => ({
      id: book.id,
      title: book.title,
      year: book.year,
      description: book.description,
      coverPath: book.coverPath,
      createdAt: book.createdAt.toISOString(),
    }));
  },
  ["public-books"],
  { revalidate: 60, tags: ["books"] }
);

export interface PublicProfileTimelineItem {
  id: number;
  year: string;
  title: string;
  place: string;
  description: string;
}

export interface PublicProfileValueItem {
  id: number;
  title: string;
  description: string;
}

export interface PublicProfileData {
  fullName: string;
  nickname: string;
  origin: string;
  portraitPath: string | null;
  portraitAlt: string;
  biographyRaw: string;
  biografi: string[];
  perjalananDakwah: PublicProfileTimelineItem[];
  pendidikan: PublicProfileTimelineItem[];
  visiMisi: {
    visi: string;
    misi: string[];
  };
  nilaiNilai: PublicProfileValueItem[];
}

function getFallbackProfileData(): PublicProfileData {
  return {
    fullName: profilConfig.fullName,
    nickname: profilConfig.nickname,
    origin: profilConfig.origin,
    portraitPath: profilConfig.portraitImage,
    portraitAlt: profilConfig.portraitAlt,
    biographyRaw: profilConfig.biografi.join("\n\n"),
    biografi: profilConfig.biografi,
    perjalananDakwah: profilConfig.perjalananDakwah.map((item, idx) => ({
      id: idx + 1,
      ...item,
    })),
    pendidikan: profilConfig.pendidikan.map((item, idx) => ({
      id: idx + 1,
      ...item,
    })),
    visiMisi: {
      visi: profilConfig.visiMisi.visi,
      misi: profilConfig.visiMisi.misi,
    },
    nilaiNilai: profilConfig.nilaiNilai.map((item, idx) => ({
      id: idx + 1,
      ...item,
    })),
  };
}

export async function fetchProfileFromDb(): Promise<PublicProfileData> {
  const [profile, timelineRows, missionRows, valueRows] = await Promise.all([
    prisma.profile.findUnique({ where: { id: 1 } }),
    prisma.profileTimelineItem.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    }),
    prisma.profileMission.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    }),
    prisma.profileValue.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    }),
  ]);

  if (!profile) {
    return getFallbackProfileData();
  }

  return {
    fullName: profile.fullName,
    nickname: profile.nickname,
    origin: profile.origin,
    portraitPath: profile.portraitPath,
    portraitAlt: profile.portraitAlt,
    biographyRaw: profile.biography,
    biografi: splitBiographyParagraphs(profile.biography),
    perjalananDakwah: timelineRows
      .filter((item) => item.type === "JOURNEY")
      .map((item) => ({
        id: item.id,
        year: item.year,
        title: item.title,
        place: item.place,
        description: item.description,
      })),
    pendidikan: timelineRows
      .filter((item) => item.type === "EDUCATION")
      .map((item) => ({
        id: item.id,
        year: item.year,
        title: item.title,
        place: item.place,
        description: item.description,
      })),
    visiMisi: {
      visi: profile.vision,
      misi: missionRows.map((m) => m.content),
    },
    nilaiNilai: valueRows.map((v) => ({
      id: v.id,
      title: v.title,
      description: v.description,
    })),
  };
}

export const getPublicProfile = unstable_cache(
  async (): Promise<PublicProfileData> => {
    try {
      return await fetchProfileFromDb();
    } catch {
      return getFallbackProfileData();
    }
  },
  ["public-profile"],
  { revalidate: 60, tags: ["profile"] }
);

export interface PublicSiteContact {
  secretariatName: string;
  address: string;
  city: string;
  whatsappDisplay: string;
  whatsappUrl: string;
  email: string;
  serviceHours: string;
  footerTagline: string;
}

export interface PublicSocialLink {
  id: number;
  name: string;
  handle: string;
  url: string;
  icon: SocialIconName;
  isActive: boolean;
  sortOrder: number;
}

function getFallbackSiteContact(): PublicSiteContact {
  return {
    secretariatName: siteConfig.contact.secretariatName,
    address: siteConfig.contact.address,
    city: siteConfig.contact.city,
    whatsappDisplay: siteConfig.contact.whatsappDisplay,
    whatsappUrl: siteConfig.contact.whatsappUrl,
    email: siteConfig.contact.email,
    serviceHours: siteConfig.contact.serviceHours,
    footerTagline: siteConfig.tagline,
  };
}

function getFallbackSocialLinks(): PublicSocialLink[] {
  return siteConfig.socialLinks.map((item, idx) => ({
    id: idx + 1,
    name: item.name,
    handle: item.handle,
    url: item.url,
    icon: normalizeSocialIcon(item.icon),
    isActive: true,
    sortOrder: idx,
  }));
}

export async function fetchSiteContactFromDb(): Promise<PublicSiteContact> {
  const row = await prisma.siteContact.findUnique({ where: { id: 1 } });
  if (!row) {
    return getFallbackSiteContact();
  }

  return {
    secretariatName: row.secretariatName,
    address: row.address,
    city: row.city,
    whatsappDisplay: row.whatsappDisplay,
    whatsappUrl: row.whatsappUrl,
    email: row.email,
    serviceHours: row.serviceHours,
    footerTagline: row.footerTagline,
  };
}

export async function fetchAllSocialLinksFromDb(): Promise<PublicSocialLink[]> {
  const rows = await prisma.socialLink.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    handle: row.handle,
    url: row.url,
    icon: normalizeSocialIcon(row.icon),
    isActive: row.isActive,
    sortOrder: row.sortOrder,
  }));
}

export const getPublicSiteContact = unstable_cache(
  async (): Promise<PublicSiteContact> => {
    try {
      return await fetchSiteContactFromDb();
    } catch {
      return getFallbackSiteContact();
    }
  },
  ["public-site-contact"],
  { revalidate: 60, tags: ["site-settings"] }
);

export const getPublicSocialLinks = unstable_cache(
  async (): Promise<PublicSocialLink[]> => {
    try {
      const [contactRow, rows] = await Promise.all([
        prisma.siteContact.findUnique({ where: { id: 1 }, select: { id: true } }),
        prisma.socialLink.findMany({
          orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        }),
      ]);

      // Only fall back to static defaults on an unseeded database;
      // if seeded and admin removed or deactivated all items, respect DB state.
      if (!contactRow && rows.length === 0) {
        return getFallbackSocialLinks();
      }

      return rows
        .filter((row) => row.isActive)
        .map((row) => ({
          id: row.id,
          name: row.name,
          handle: row.handle,
          url: row.url,
          icon: normalizeSocialIcon(row.icon),
          isActive: row.isActive,
          sortOrder: row.sortOrder,
        }));
    } catch {
      return getFallbackSocialLinks();
    }
  },
  ["public-social-links"],
  { revalidate: 60, tags: ["site-settings"] }
);

export interface PublicHomeSettings {
  heroType: "VIDEO" | "PHOTO";
  heroGreeting: string;
  heroHeading: string;
  heroTagline: string;
  heroPosterPath: string | null;
  heroPosterAlt: string;
  heroYoutubeId: string | null;
  heroVideoTitle: string;
  featuredSermonId: number | null;
  showSermons: boolean;
  sermonsTitle: string;
  sermonsSubtitle: string;
  showEvents: boolean;
  eventsTitle: string;
  eventsSubtitle: string;
  showArticles: boolean;
  articlesTitle: string;
  articlesSubtitle: string;
  showTestimonials: boolean;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  showSocial: boolean;
  socialTitle: string;
  socialSubtitle: string;
  seoTitle: string;
  seoDescription: string;
}

export interface AdminSermonOption {
  id: number;
  title: string;
}

export function getFallbackHomeSettings(): PublicHomeSettings {
  return {
    heroType: siteConfig.hero.type === "photo" ? "PHOTO" : "VIDEO",
    heroGreeting: siteConfig.hero.greeting,
    heroHeading: siteConfig.hero.heading,
    heroTagline: siteConfig.hero.tagline,
    heroPosterPath: siteConfig.hero.posterImage,
    heroPosterAlt: siteConfig.hero.posterAlt,
    heroYoutubeId: siteConfig.hero.youtubeId,
    heroVideoTitle: siteConfig.hero.videoTitle,
    featuredSermonId: null,
    showSermons: true,
    sermonsTitle: "Ceramah Terbaru",
    sermonsSubtitle: "Simak rekaman kajian pilihan dalam format video dan audio.",
    showEvents: true,
    eventsTitle: "Jadwal Ceramah Terdekat",
    eventsSubtitle: "Agenda pengajian tatap muka yang akan datang.",
    showArticles: true,
    articlesTitle: "Artikel Dakwah Terbaru",
    articlesSubtitle:
      "Renungan singkat untuk menemani keseharian di rumah dan kampung.",
    showTestimonials: true,
    testimonialsTitle: "Kata Jamaah",
    testimonialsSubtitle:
      "Pengalaman jamaah dan pengurus masjid yang pernah mengaji bersama.",
    showSocial: true,
    socialTitle: "Ikuti Dakwah di Media Sosial",
    socialSubtitle:
      "Potongan kajian singkat, pengingat harian, dan kabar kegiatan terbaru.",
    seoTitle: `${siteConfig.name} | Pusat Informasi Resmi Dakwah`,
    seoDescription: siteConfig.description,
  };
}

export async function fetchHomeSettingsFromDb(): Promise<PublicHomeSettings> {
  const row = await prisma.homePageSettings.findUnique({ where: { id: 1 } });
  if (!row) {
    return getFallbackHomeSettings();
  }

  return {
    heroType: row.heroType,
    heroGreeting: row.heroGreeting,
    heroHeading: row.heroHeading,
    heroTagline: row.heroTagline,
    heroPosterPath: row.heroPosterPath,
    heroPosterAlt: row.heroPosterAlt,
    heroYoutubeId: row.heroYoutubeId,
    heroVideoTitle: row.heroVideoTitle,
    featuredSermonId: row.featuredSermonId,
    showSermons: row.showSermons,
    sermonsTitle: row.sermonsTitle,
    sermonsSubtitle: row.sermonsSubtitle,
    showEvents: row.showEvents,
    eventsTitle: row.eventsTitle,
    eventsSubtitle: row.eventsSubtitle,
    showArticles: row.showArticles,
    articlesTitle: row.articlesTitle,
    articlesSubtitle: row.articlesSubtitle,
    showTestimonials: row.showTestimonials,
    testimonialsTitle: row.testimonialsTitle,
    testimonialsSubtitle: row.testimonialsSubtitle,
    showSocial: row.showSocial,
    socialTitle: row.socialTitle,
    socialSubtitle: row.socialSubtitle,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
  };
}

export async function fetchAdminSermonOptions(): Promise<AdminSermonOption[]> {
  return prisma.sermon.findMany({
    orderBy: { publishedAt: "desc" },
    select: { id: true, title: true },
  });
}

export const getPublicHomeSettings = unstable_cache(
  async (): Promise<PublicHomeSettings> => {
    try {
      return await fetchHomeSettingsFromDb();
    } catch {
      return getFallbackHomeSettings();
    }
  },
  ["public-home-settings"],
  { revalidate: 60, tags: ["home-settings"] }
);

export interface PublicSiteBranding {
  logoPath: string | null;
  logoAlt: string;
  showBrandText: boolean;
  faviconPath: string | null;
}

export function getFallbackSiteBranding(): PublicSiteBranding {
  return {
    logoPath: null,
    logoAlt: `Logo ${siteConfig.name}`,
    showBrandText: true,
    faviconPath: null,
  };
}

export async function fetchSiteBrandingFromDb(): Promise<PublicSiteBranding> {
  const row = await prisma.siteBranding.findUnique({ where: { id: 1 } });
  if (!row) {
    return getFallbackSiteBranding();
  }

  return {
    logoPath: row.logoPath,
    logoAlt: row.logoAlt,
    showBrandText: row.showBrandText,
    faviconPath: row.faviconPath,
  };
}

export const getPublicSiteBranding = unstable_cache(
  async (): Promise<PublicSiteBranding> => {
    try {
      return await fetchSiteBrandingFromDb();
    } catch {
      return getFallbackSiteBranding();
    }
  },
  ["public-site-branding"],
  { revalidate: 60, tags: ["site-branding"] }
);

export async function getSitemapEntries() {
  try {
    const [sermons, playlists, articles, bookCount] = await Promise.all([
      prisma.sermon.findMany({
        select: { slug: true, updatedAt: true },
        orderBy: { publishedAt: "desc" },
      }),
      prisma.sermonCategory.findMany({
        select: { slug: true, createdAt: true },
      }),
      prisma.article.findMany({
        select: { slug: true, updatedAt: true },
        orderBy: { publishedAt: "desc" },
      }),
      prisma.book.count(),
    ]);

    return { sermons, playlists, articles, hasBooks: bookCount > 0 };
  } catch {
    return { sermons: [], playlists: [], articles: [], hasBooks: false };
  }
}
