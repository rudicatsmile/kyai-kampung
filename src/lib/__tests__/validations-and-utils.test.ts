import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  extractYouTubeId,
  generateUniqueSlug,
  getTodayStartWib,
  getTodayWibInputValue,
  paginate,
  slugify,
} from "@/lib/utils";
import {
  isValidIndonesianContact,
  invitationSchema,
} from "@/lib/validations/invitation";
import { newsletterSchema } from "@/lib/validations/newsletter";
import {
  articleSchema,
  bookSchema,
  gallerySchema,
  liveStatusSchema,
  sermonSchema,
} from "@/lib/validations/admin";
import { checkRateLimit, resetRateLimitStore } from "@/lib/rate-limit";
import {
  parseByteRange,
  resolveSafeUploadKey,
  resolveSafeUploadPath,
  validateUploadBuffer,
} from "@/lib/uploads";
import { getValidatedGaId, getValidatedMetaPixelId } from "@/lib/analytics";
import {
  profileBiographySchema,
  profileTimelineListSchema,
  profileValuesListSchema,
  profileVisionMissionSchema,
  splitBiographyParagraphs,
} from "@/lib/validations/profile";
import {
  isValidHttpUrl,
  normalizeSocialIcon,
  siteContactSchema,
  socialLinkSchema,
} from "@/lib/validations/site-settings";
import {
  homeHeroSchema,
  homeSectionsSchema,
  homeSeoSchema,
  resolveHeroYoutubeId,
} from "@/lib/validations/home-settings";
import {
  getFaviconMimeType,
  isRasterManifestIcon,
  siteBrandingSchema,
} from "@/lib/validations/site-branding";

describe("Utility helpers", () => {
  it("extracts 11-char YouTube IDs from watch, youtu.be, and live URLs", () => {
    assert.equal(
      extractYouTubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"),
      "dQw4w9WgXcQ"
    );
    assert.equal(extractYouTubeId("https://youtu.be/aqz-KE-bpKQ"), "aqz-KE-bpKQ");
    assert.equal(
      extractYouTubeId("https://www.youtube.com/live/jfKfPfyJRdk"),
      "jfKfPfyJRdk"
    );
    assert.equal(extractYouTubeId("https://example.com/video"), null);
  });

  it("generates unique slugs with incremental suffixes on collision", () => {
    assert.equal(slugify("Sabar Itu Ada Batasnya? Ini Jawabannya"), "sabar-itu-ada-batasnya-ini-jawabannya");
    assert.equal(
      generateUniqueSlug("Kajian Subuh", ["kajian-subuh", "kajian-subuh-2"]),
      "kajian-subuh-3"
    );
  });

  it("computes WIB 00:00 start cleanly", () => {
    const sample = new Date("2026-11-29T04:00:00.000Z"); // 11:00 WIB on 2026-11-29
    const wibStart = getTodayStartWib(sample);
    assert.equal(wibStart.toISOString(), "2026-11-28T17:00:00.000Z");
  });

  it("paginates collections safely", () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    const page2 = paginate(items, 2, 12);
    assert.equal(page2.page, 2);
    assert.equal(page2.totalPages, 3);
    assert.equal(page2.items.length, 12);
    assert.equal(page2.items[0], 13);

    const clamped = paginate(items, 99, 12);
    assert.equal(clamped.page, 3);
    assert.equal(clamped.items.length, 1);
  });
});

describe("PRD Validation Schemas", () => {
  it("validates Indonesian WhatsApp and phone contacts (9-15 digits, 0 or +62)", () => {
    assert.equal(isValidIndonesianContact("081234567890"), true);
    assert.equal(isValidIndonesianContact("+6281234567890"), true);
    assert.equal(isValidIndonesianContact("0812-3456-7890"), true);
    assert.equal(isValidIndonesianContact("081234"), false);
    assert.equal(isValidIndonesianContact("6281234567890"), false);
  });

  it("accepts valid invitation and rejects past dates", () => {
    const today = getTodayWibInputValue();
    const valid = invitationSchema.safeParse({
      name: "Bapak Slamet Riyadi",
      contact: "081234567890",
      eventDate: today,
      location: "Masjid Nurul Huda, Jl. Mawar No. 5, Magelang",
    });
    assert.equal(valid.success, true);

    const past = invitationSchema.safeParse({
      name: "Bapak Slamet Riyadi",
      contact: "081234567890",
      eventDate: "2020-01-01",
      location: "Masjid Nurul Huda, Jl. Mawar No. 5, Magelang",
    });
    assert.equal(past.success, false);
  });

  it("validates newsletter email up to 120 chars", () => {
    assert.equal(
      newsletterSchema.safeParse({ email: "jamaah@kyaikampung.id" }).success,
      true
    );
    assert.equal(
      newsletterSchema.safeParse({ email: "bukan-email" }).success,
      false
    );
  });

  it("requires at least YouTube URL or audioPath for Sermon", () => {
    const missingMedia = sermonSchema.safeParse({
      title: "Judul Ceramah Contoh",
      description: "Deskripsi minimal sepuluh karakter untuk ceramah ini.",
      categoryId: 1,
      publishedAt: "2026-11-29",
      youtubeUrl: "",
      audioPath: "",
    });
    assert.equal(missingMedia.success, false);

    const audioOnly = sermonSchema.safeParse({
      title: "Judul Ceramah Contoh",
      description: "Deskripsi minimal sepuluh karakter untuk ceramah ini.",
      categoryId: 1,
      publishedAt: "2026-11-29",
      youtubeUrl: "",
      audioPath: "/samples/ceramah-contoh.wav",
    });
    assert.equal(audioOnly.success, true);
  });

  it("enforces max 5 tags and 100+ char content for Article", () => {
    const content = "A".repeat(120);
    const valid = articleSchema.safeParse({
      title: "Tiga Adab Bertamu",
      excerpt: "Ringkasan tulisan dakwah minimal dua puluh karakter.",
      content,
      categoryId: 1,
      tags: ["adab", "keluarga"],
      publishedAt: "2026-11-29",
    });
    assert.equal(valid.success, true);

    const tooManyTags = articleSchema.safeParse({
      title: "Tiga Adab Bertamu",
      excerpt: "Ringkasan tulisan dakwah minimal dua puluh karakter.",
      content,
      categoryId: 1,
      tags: ["a1", "a2", "a3", "a4", "a5", "a6"],
      publishedAt: "2026-11-29",
    });
    assert.equal(tooManyTags.success, false);
  });

  it("enforces Gallery conditional media, Book year bounds, and LiveStatus YouTube rule", () => {
    assert.equal(
      gallerySchema.safeParse({
        type: "PHOTO",
        title: "Foto Kegiatan",
        imagePath: "",
      }).success,
      false
    );
    assert.equal(
      gallerySchema.safeParse({
        type: "VIDEO",
        title: "Video Kegiatan",
        youtubeUrl: "https://youtu.be/dQw4w9WgXcQ",
      }).success,
      true
    );

    assert.equal(
      bookSchema.safeParse({
        title: "Ngaji di Serambi",
        year: 1940,
        description: "Kumpulan tulisan dakwah ringan.",
      }).success,
      false
    );

    assert.equal(
      liveStatusSchema.safeParse({
        isLive: true,
        title: "Siaran",
        youtubeUrl: "",
      }).success,
      false
    );
  });
});

describe("Security: Rate limit & Upload validation", () => {
  it("allows 5 submissions per 10 minutes per IP and blocks the 6th", () => {
    resetRateLimitStore();
    const start = 1_700_000_000_000;
    for (let i = 0; i < 5; i += 1) {
      const res = checkRateLimit("invitation", "203.0.113.10", {
        now: start + i * 1000,
      });
      assert.equal(res.allowed, true);
    }

    const sixth = checkRateLimit("invitation", "203.0.113.10", {
      now: start + 10_000,
    });
    assert.equal(sixth.allowed, false);

    // Different IP is still allowed
    const otherIp = checkRateLimit("invitation", "203.0.113.11", {
      now: start + 10_000,
    });
    assert.equal(otherIp.allowed, true);

    // After 10 minutes window, allowed again
    const afterWindow = checkRateLimit("invitation", "203.0.113.10", {
      now: start + 10 * 60 * 1000 + 1000,
    });
    assert.equal(afterWindow.allowed, true);
  });

  it("validates upload magic bytes and rejects path traversal", () => {
    const validPng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    assert.equal(validateUploadBuffer("image", validPng, "image/png").ok, true);

    const fakePng = Buffer.from("<html>alert(1)</html>", "utf8");
    assert.equal(validateUploadBuffer("image", fakePng, "image/png").ok, false);

    const validPdf = Buffer.from("%PDF-1.4 sample", "utf8");
    assert.equal(validateUploadBuffer("pdf", validPdf, "application/pdf").ok, true);

    const validIco = Buffer.from([0x00, 0x00, 0x01, 0x00, 0x01, 0x00]);
    assert.equal(validateUploadBuffer("icon", validIco, "image/x-icon").ok, true);
    assert.equal(validateUploadBuffer("icon", fakePng, "image/x-icon").ok, false);

    assert.equal(resolveSafeUploadPath(["..", "package.json"]), null);
    assert.notEqual(resolveSafeUploadPath(["images", "sample.jpg"]), null);
    assert.equal(resolveSafeUploadKey(["images", "..", "secret.jpg"]), null);
    assert.equal(resolveSafeUploadKey(["images", "photo.jpg"]), "images/photo.jpg");
  });

  it("parses byte ranges for full, open-ended, and suffix requests", () => {
    assert.deepEqual(parseByteRange("bytes=2-5", 10), { start: 2, end: 5 });
    assert.deepEqual(parseByteRange("bytes=7-", 10), { start: 7, end: 9 });
    assert.deepEqual(parseByteRange("bytes=-3", 10), { start: 7, end: 9 });
    assert.equal(parseByteRange("bytes=10-", 10), null);
  });

  it("validates GA and Meta Pixel tracking IDs strictly", () => {
    assert.equal(getValidatedGaId(""), null);
    assert.equal(getValidatedGaId("G-ABC123XYZ"), "G-ABC123XYZ");
    assert.equal(getValidatedGaId("'; alert(1); //"), null);

    assert.equal(getValidatedMetaPixelId(""), null);
    assert.equal(getValidatedMetaPixelId("123456789012345"), "123456789012345");
    assert.equal(getValidatedMetaPixelId("1234<script>"), null);
  });
});

describe("Profile DB Validation & Paragraph Helpers", () => {
  it("splits biography text into clean paragraphs separated by blank lines", () => {
    const raw = "Paragraf pertama tentang beliau.\n\nParagraf kedua tentang dakwah.\r\n\r\n  \r\nParagraf ketiga.";
    assert.deepEqual(splitBiographyParagraphs(raw), [
      "Paragraf pertama tentang beliau.",
      "Paragraf kedua tentang dakwah.",
      "Paragraf ketiga.",
    ]);
  });

  it("validates biography, timeline, vision/mission, and values schemas", () => {
    assert.equal(
      profileBiographySchema.safeParse({
        fullName: "KH. Ahmad Mudzakir",
        nickname: "Kyai Kampung",
        origin: "Klaten, Jawa Tengah",
        portraitPath: "/images/kyai-profil.jpg",
        portraitAlt: "Potret Kyai Kampung",
        biography: "Paragraf pertama minimal dua puluh karakter.",
      }).success,
      true
    );

    assert.equal(
      profileBiographySchema.safeParse({
        fullName: "KH",
        nickname: "Kyai Kampung",
        origin: "Klaten",
        portraitAlt: "Foto",
        biography: "Pendek",
      }).success,
      false
    );

    assert.equal(
      profileTimelineListSchema.safeParse({
        items: [
          {
            year: "2008",
            title: "Merintis Kajian",
            place: "Masjid Al-Hidayah",
            description: "Kajian rutin subuh dan malam Jumat bersama warga.",
          },
        ],
      }).success,
      true
    );

    assert.equal(
      profileVisionMissionSchema.safeParse({
        vision: "Menghadirkan dakwah yang teduh dan membumi.",
        missions: [{ content: "Menyampaikan ajaran dengan bahasa sederhana." }],
      }).success,
      true
    );

    assert.equal(
      profileValuesListSchema.safeParse({
        items: [
          {
            title: "Bahasa yang Sederhana",
            description: "Disampaikan tanpa istilah yang membingungkan.",
          },
        ],
      }).success,
      true
    );
  });
});

describe("Site Contact & Social Link Validations", () => {
  it("validates http and https URLs strictly", () => {
    assert.equal(isValidHttpUrl("https://instagram.com/kyaikampung.id"), true);
    assert.equal(isValidHttpUrl("http://localhost:3000/kontak"), true);
    assert.equal(isValidHttpUrl("javascript:alert(1)"), false);
    assert.equal(isValidHttpUrl("/relative-path"), false);
  });

  it("normalizes unknown icon names safely to other", () => {
    assert.equal(normalizeSocialIcon("youtube"), "youtube");
    assert.equal(normalizeSocialIcon("telegram"), "telegram");
    assert.equal(normalizeSocialIcon("unknown-platform"), "other");
  });

  it("validates secretariat contact and social link schemas", () => {
    assert.equal(
      siteContactSchema.safeParse({
        secretariatName: "Sekretariat Majelis Serambi Kyai Kampung",
        address: "Jl. Masjid Agung No. 14, Kauman",
        city: "Klaten, Jawa Tengah 57411",
        whatsappDisplay: "0812-0000-0000",
        whatsappUrl: "https://wa.me/6281200000000",
        email: "halo@kyaikampung.id",
        serviceHours: "Senin sampai Sabtu, 08.00 - 16.00 WIB",
        footerTagline: "Dakwah yang dekat, bahasanya sederhana, pintunya terbuka untuk semua.",
      }).success,
      true
    );

    assert.equal(
      siteContactSchema.safeParse({
        secretariatName: "Sekretariat",
        address: "Jl. Masjid Agung",
        city: "Klaten",
        whatsappDisplay: "0812-0000-0000",
        whatsappUrl: "wa.me/6281200000000",
        email: "bukan-email",
        serviceHours: "Senin",
        footerTagline: "Tagline contoh",
      }).success,
      false
    );

    assert.equal(
      socialLinkSchema.safeParse({
        name: "Telegram",
        handle: "@kyaikampung_id",
        url: "https://t.me/kyaikampung_id",
        icon: "telegram",
        isActive: true,
      }).success,
      true
    );

    assert.equal(
      socialLinkSchema.safeParse({
        name: "T",
        handle: "",
        url: "ftp://invalid.example",
        icon: "instagram",
        isActive: true,
      }).success,
      false
    );
  });
});

describe("Homepage Settings Validations", () => {
  it("resolves 11-char YouTube IDs or full URLs for hero video", () => {
    assert.equal(resolveHeroYoutubeId("dQw4w9WgXcQ"), "dQw4w9WgXcQ");
    assert.equal(
      resolveHeroYoutubeId("https://youtu.be/aqz-KE-bpKQ"),
      "aqz-KE-bpKQ"
    );
    assert.equal(resolveHeroYoutubeId("https://example.com"), null);
  });

  it("validates homeHeroSchema conditionally by VIDEO vs PHOTO mode", () => {
    assert.equal(
      homeHeroSchema.safeParse({
        heroType: "VIDEO",
        heroGreeting: "Assalamualaikum warahmatullahi wabarakatuh",
        heroHeading: "Kyai Kampung",
        heroTagline: "Dakwah yang dekat, bahasanya sederhana.",
        heroPosterPath: "/images/hero-serambi.jpg",
        heroPosterAlt: "Suasana kajian di serambi masjid",
        heroYoutubeInput: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        heroVideoTitle: "Pengenalan Dakwah Kyai Kampung",
      }).success,
      true
    );

    // VIDEO mode without valid YouTube URL or ID must fail
    assert.equal(
      homeHeroSchema.safeParse({
        heroType: "VIDEO",
        heroGreeting: "Assalamualaikum",
        heroHeading: "Kyai Kampung",
        heroTagline: "Dakwah yang dekat dan sederhana.",
        heroPosterPath: "/images/hero-serambi.jpg",
        heroPosterAlt: "Poster kajian",
        heroYoutubeInput: "",
        heroVideoTitle: "Judul Video",
      }).success,
      false
    );

    // PHOTO mode requires heroPosterPath and allows empty YouTube fields
    assert.equal(
      homeHeroSchema.safeParse({
        heroType: "PHOTO",
        heroGreeting: "Assalamualaikum",
        heroHeading: "Kyai Kampung",
        heroTagline: "Dakwah yang dekat dan sederhana.",
        heroPosterPath: "/images/hero-serambi.jpg",
        heroPosterAlt: "Poster kajian",
        heroYoutubeInput: "",
        heroVideoTitle: "",
      }).success,
      true
    );

    assert.equal(
      homeHeroSchema.safeParse({
        heroType: "PHOTO",
        heroGreeting: "Assalamualaikum",
        heroHeading: "Kyai Kampung",
        heroTagline: "Dakwah yang dekat dan sederhana.",
        heroPosterPath: "",
        heroPosterAlt: "Poster kajian",
        heroYoutubeInput: "",
        heroVideoTitle: "",
      }).success,
      false
    );
  });

  it("validates homeSectionsSchema and homeSeoSchema", () => {
    assert.equal(
      homeSectionsSchema.safeParse({
        featuredSermonId: 3,
        showSermons: true,
        sermonsTitle: "Ceramah Terbaru",
        sermonsSubtitle: "Simak rekaman kajian pilihan.",
        showEvents: true,
        eventsTitle: "Jadwal Ceramah Terdekat",
        eventsSubtitle: "Agenda pengajian yang akan datang.",
        showArticles: true,
        articlesTitle: "Artikel Dakwah Terbaru",
        articlesSubtitle: "Renungan singkat harian.",
        showTestimonials: false,
        testimonialsTitle: "Kata Jamaah",
        testimonialsSubtitle: "Pengalaman jamaah majelis.",
        showSocial: true,
        socialTitle: "Ikuti Dakwah di Media Sosial",
        socialSubtitle: "Kabar kajian terbaru.",
      }).success,
      true
    );

    assert.equal(
      homeSeoSchema.safeParse({
        seoTitle: "Kyai Kampung | Pusat Informasi Resmi Dakwah",
        seoDescription:
          "Website resmi profil penceramah Kyai Kampung berisi jadwal dan ceramah.",
      }).success,
      true
    );

    assert.equal(
      homeSeoSchema.safeParse({
        seoTitle: "K",
        seoDescription: "Pendek",
      }).success,
      false
    );
  });
});

describe("Site Branding & Favicon Helpers", () => {
  it("resolves favicon MIME type and PWA manifest eligibility", () => {
    assert.equal(getFaviconMimeType("/uploads/icons/fav.ico"), "image/x-icon");
    assert.equal(getFaviconMimeType("/uploads/icons/fav.webp"), "image/webp");
    assert.equal(getFaviconMimeType("/icons/icon-192.png"), "image/png");

    assert.equal(isRasterManifestIcon("/uploads/icons/fav.ico"), false);
    assert.equal(isRasterManifestIcon("/uploads/icons/fav.png"), true);
    assert.equal(isRasterManifestIcon(null), false);
  });

  it("validates siteBrandingSchema safely", () => {
    assert.equal(
      siteBrandingSchema.safeParse({
        logoPath: "/uploads/images/logo.png",
        logoAlt: "Logo Kyai Kampung",
        showBrandText: true,
        faviconPath: "/uploads/icons/fav.ico",
      }).success,
      true
    );

    assert.equal(
      siteBrandingSchema.safeParse({
        logoPath: "",
        logoAlt: "A",
        showBrandText: false,
        faviconPath: "",
      }).success,
      false
    );
  });
});
