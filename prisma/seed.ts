import { PrismaClient } from "@prisma/client";
import { profilConfig } from "../src/config/profil";
import { siteConfig } from "../src/config/site";
import { hashPassword } from "../src/lib/password";
import {
  dummyArticleCategories,
  dummyArticles,
  dummyBooks,
  dummyEvents,
  dummyGalleryItems,
  dummyInvitations,
  dummySermonCategories,
  dummySermons,
  dummySubscribers,
  dummyTags,
  dummyTestimonials,
} from "../src/lib/dummy-data";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "ADMIN_EMAIL dan ADMIN_PASSWORD wajib diisi pada environment variable sebelum menjalankan seed."
    );
  }

  const passwordHash = await hashPassword(adminPassword);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      name: "Pengelola Kyai Kampung",
      passwordHash,
    },
    create: {
      name: "Pengelola Kyai Kampung",
      email: adminEmail,
      passwordHash,
    },
  });

  // LiveStatus single row (id = 1, isLive = false per PRD Task 2.1)
  await prisma.liveStatus.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      isLive: false,
      title: null,
      youtubeUrl: null,
    },
  });

  // 3 SermonCategories (Akhlak, Fiqih, Motivasi)
  const sermonCatByDummyId = new Map<number, number>();
  for (const cat of dummySermonCategories) {
    const saved = await prisma.sermonCategory.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
      },
    });
    sermonCatByDummyId.set(cat.id, saved.id);
  }

  // Sermons
  for (const sermon of dummySermons) {
    const realCategoryId = sermonCatByDummyId.get(sermon.categoryId);
    if (!realCategoryId) continue;

    await prisma.sermon.upsert({
      where: { slug: sermon.slug },
      update: {},
      create: {
        title: sermon.title,
        slug: sermon.slug,
        description: sermon.description,
        youtubeId: sermon.youtubeId,
        audioPath: sermon.audioPath,
        materialPath: sermon.materialPath,
        categoryId: realCategoryId,
        publishedAt: new Date(sermon.publishedAt),
      },
    });
  }

  // Events (seed only if table is empty to avoid duplicating relative dates on re-seed)
  const existingEventCount = await prisma.event.count();
  if (existingEventCount === 0) {
    await prisma.event.createMany({
      data: dummyEvents.map((event) => ({
        title: event.title,
        startAt: new Date(event.startAt),
        venue: event.venue,
        city: event.city,
        description: event.description,
      })),
    });
  }

  // ArticleCategories
  const articleCatByDummyId = new Map<number, number>();
  for (const cat of dummyArticleCategories) {
    const saved = await prisma.articleCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name },
      create: {
        name: cat.name,
        slug: cat.slug,
      },
    });
    articleCatByDummyId.set(cat.id, saved.id);
  }

  // Tags
  const tagByDummyId = new Map<number, number>();
  for (const tag of dummyTags) {
    const saved = await prisma.tag.upsert({
      where: { slug: tag.slug },
      update: { name: tag.name },
      create: {
        name: tag.name,
        slug: tag.slug,
      },
    });
    tagByDummyId.set(tag.id, saved.id);
  }

  // Articles
  for (const article of dummyArticles) {
    const realCategoryId = articleCatByDummyId.get(article.categoryId);
    if (!realCategoryId) continue;

    const connectTags = article.tagIds
      .map((id) => tagByDummyId.get(id))
      .filter((id): id is number => Boolean(id))
      .map((id) => ({ id }));

    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        title: article.title,
        slug: article.slug,
        excerpt: article.excerpt,
        content: article.content,
        coverPath: article.coverPath,
        categoryId: realCategoryId,
        publishedAt: new Date(article.publishedAt),
        tags: {
          connect: connectTags,
        },
      },
    });
  }

  // GalleryItems
  const existingGalleryCount = await prisma.galleryItem.count();
  if (existingGalleryCount === 0) {
    await prisma.galleryItem.createMany({
      data: dummyGalleryItems.map((item) => ({
        type: item.type,
        title: item.title,
        caption: item.caption,
        imagePath: item.imagePath,
        youtubeId: item.youtubeId,
        createdAt: new Date(item.createdAt),
      })),
    });
  }

  // Testimonials
  const existingTestimonialCount = await prisma.testimonial.count();
  if (existingTestimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: dummyTestimonials.map((item) => ({
        name: item.name,
        origin: item.origin,
        message: item.message,
        createdAt: new Date(item.createdAt),
      })),
    });
  }

  // Books
  const existingBookCount = await prisma.book.count();
  if (existingBookCount === 0) {
    await prisma.book.createMany({
      data: dummyBooks.map((book) => ({
        title: book.title,
        year: book.year,
        description: book.description,
        coverPath: book.coverPath,
        createdAt: new Date(book.createdAt),
      })),
    });
  }

  // Invitations
  const existingInvitationCount = await prisma.invitation.count();
  if (existingInvitationCount === 0) {
    await prisma.invitation.createMany({
      data: dummyInvitations.map((inv) => ({
        name: inv.name,
        contact: inv.contact,
        eventDate: new Date(`${inv.eventDate}T00:00:00.000Z`),
        location: inv.location,
        createdAt: new Date(inv.createdAt),
      })),
    });
  }

  // Subscribers
  for (const sub of dummySubscribers) {
    await prisma.subscriber.upsert({
      where: { email: sub.email },
      update: {},
      create: {
        email: sub.email,
        createdAt: new Date(sub.createdAt),
      },
    });
  }

  // Profile (id = 1)
  await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      fullName: profilConfig.fullName,
      nickname: profilConfig.nickname,
      origin: profilConfig.origin,
      portraitPath: profilConfig.portraitImage,
      portraitAlt: profilConfig.portraitAlt,
      biography: profilConfig.biografi.join("\n\n"),
      vision: profilConfig.visiMisi.visi,
    },
  });

  const existingJourneyCount = await prisma.profileTimelineItem.count({
    where: { type: "JOURNEY" },
  });
  if (existingJourneyCount === 0) {
    await prisma.profileTimelineItem.createMany({
      data: profilConfig.perjalananDakwah.map((item, idx) => ({
        type: "JOURNEY",
        year: item.year,
        title: item.title,
        place: item.place,
        description: item.description,
        sortOrder: idx,
      })),
    });
  }

  const existingEducationCount = await prisma.profileTimelineItem.count({
    where: { type: "EDUCATION" },
  });
  if (existingEducationCount === 0) {
    await prisma.profileTimelineItem.createMany({
      data: profilConfig.pendidikan.map((item, idx) => ({
        type: "EDUCATION",
        year: item.year,
        title: item.title,
        place: item.place,
        description: item.description,
        sortOrder: idx,
      })),
    });
  }

  const existingMissionCount = await prisma.profileMission.count();
  if (existingMissionCount === 0) {
    await prisma.profileMission.createMany({
      data: profilConfig.visiMisi.misi.map((content, idx) => ({
        content,
        sortOrder: idx,
      })),
    });
  }

  const existingValueCount = await prisma.profileValue.count();
  if (existingValueCount === 0) {
    await prisma.profileValue.createMany({
      data: profilConfig.nilaiNilai.map((item, idx) => ({
        title: item.title,
        description: item.description,
        sortOrder: idx,
      })),
    });
  }

  // Site Contact (id = 1) & Social Links
  await prisma.siteContact.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      secretariatName: siteConfig.contact.secretariatName,
      address: siteConfig.contact.address,
      city: siteConfig.contact.city,
      whatsappDisplay: siteConfig.contact.whatsappDisplay,
      whatsappUrl: siteConfig.contact.whatsappUrl,
      email: siteConfig.contact.email,
      serviceHours: siteConfig.contact.serviceHours,
      footerTagline: siteConfig.tagline,
    },
  });

  const existingSocialCount = await prisma.socialLink.count();
  if (existingSocialCount === 0) {
    await prisma.socialLink.createMany({
      data: siteConfig.socialLinks.map((item, idx) => ({
        name: item.name,
        handle: item.handle,
        url: item.url,
        icon: item.icon,
        isActive: true,
        sortOrder: idx,
      })),
    });
  }

  // Home Page Settings (id = 1)
  await prisma.homePageSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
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
    },
  });

  // Site Branding (id = 1)
  await prisma.siteBranding.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      logoPath: null,
      logoAlt: `Logo ${siteConfig.name}`,
      showBrandText: true,
      faviconPath: null,
    },
  });

  console.log("Seed database Kyai Kampung selesai.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
