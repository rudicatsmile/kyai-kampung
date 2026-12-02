"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { getFallbackHomeSettings } from "@/lib/queries";
import { revalidatePublicHome } from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import {
  homeHeroSchema,
  homeSectionsSchema,
  homeSeoSchema,
  resolveHeroYoutubeId,
  type HomeHeroInput,
  type HomeSectionsInput,
  type HomeSeoInput,
} from "@/lib/validations/home-settings";

async function ensureAdminSession(): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await requireAdminSession();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }
}

function revalidateHomeViews() {
  revalidatePublicHome();
  revalidatePath("/admin/beranda");
}

export async function saveHomeHeroAction(
  input: HomeHeroInput
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await ensureAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  const parsed = homeHeroSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data Hero beranda tidak valid.",
    };
  }

  const nextPosterPath = parsed.data.heroPosterPath?.trim() || null;
  const nextYoutubeId =
    parsed.data.heroType === "VIDEO"
      ? resolveHeroYoutubeId(parsed.data.heroYoutubeInput)
      : null;

  try {
    const existing = await prisma.homePageSettings.findUnique({
      where: { id: 1 },
      select: { heroPosterPath: true },
    });

    const defaults = getFallbackHomeSettings();
    const heroData = {
      heroType: parsed.data.heroType,
      heroGreeting: parsed.data.heroGreeting,
      heroHeading: parsed.data.heroHeading,
      heroTagline: parsed.data.heroTagline,
      heroPosterPath: nextPosterPath,
      heroPosterAlt: parsed.data.heroPosterAlt,
      heroYoutubeId: nextYoutubeId,
      heroVideoTitle: parsed.data.heroVideoTitle?.trim() || defaults.heroVideoTitle,
    };

    await prisma.homePageSettings.upsert({
      where: { id: 1 },
      update: heroData,
      create: {
        id: 1,
        ...defaults,
        ...heroData,
      },
    });

    if (existing?.heroPosterPath && existing.heroPosterPath !== nextPosterPath) {
      await deleteUploadedFile(existing.heroPosterPath);
    }

    revalidateHomeViews();
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan pengaturan Hero beranda." };
  }
}

export async function saveHomeSectionsAction(
  input: HomeSectionsInput
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await ensureAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  const parsed = homeSectionsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? "Data bagian beranda tidak valid.",
    };
  }

  try {
    if (parsed.data.featuredSermonId !== null) {
      const sermon = await prisma.sermon.findUnique({
        where: { id: parsed.data.featuredSermonId },
        select: { id: true },
      });
      if (!sermon) {
        return {
          ok: false,
          error: "Ceramah unggulan yang dipilih tidak ditemukan.",
        };
      }
    }

    const defaults = getFallbackHomeSettings();

    await prisma.homePageSettings.upsert({
      where: { id: 1 },
      update: parsed.data,
      create: {
        id: 1,
        ...defaults,
        ...parsed.data,
      },
    });

    revalidateHomeViews();
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan pengaturan bagian konten beranda." };
  }
}

export async function saveHomeSeoAction(
  input: HomeSeoInput
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await ensureAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  const parsed = homeSeoSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data SEO beranda tidak valid.",
    };
  }

  try {
    const defaults = getFallbackHomeSettings();

    await prisma.homePageSettings.upsert({
      where: { id: 1 },
      update: parsed.data,
      create: {
        id: 1,
        ...defaults,
        ...parsed.data,
      },
    });

    revalidateHomeViews();
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan metadata SEO beranda." };
  }
}
