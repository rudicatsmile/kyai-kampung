"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicSiteSettings } from "@/lib/revalidation";
import {
  siteContactSchema,
  socialLinkSchema,
  type SiteContactInput,
  type SocialLinkInput,
} from "@/lib/validations/site-settings";

async function checkAdminSession(): Promise<{ ok: true } | { ok: false; error: string }> {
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

function revalidateAllSiteSettingViews() {
  revalidatePublicSiteSettings();
  revalidatePath("/admin/kontak");
}

export async function updateSiteContactAction(
  input: SiteContactInput
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await checkAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  const parsed = siteContactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data sekretariat tidak valid.",
    };
  }

  try {
    await prisma.siteContact.upsert({
      where: { id: 1 },
      update: parsed.data,
      create: {
        id: 1,
        ...parsed.data,
      },
    });

    revalidateAllSiteSettingViews();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal menyimpan data sekretariat dan footer.",
    };
  }
}

export async function saveSocialLinkAction(
  input: SocialLinkInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await checkAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  const parsed = socialLinkSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? "Data media sosial tidak valid.",
    };
  }

  try {
    if (typeof id === "number") {
      if (!Number.isInteger(id) || id <= 0) {
        return { ok: false, error: "ID media sosial tidak valid." };
      }

      const existing = await prisma.socialLink.findUnique({ where: { id } });
      if (!existing) {
        return { ok: false, error: "Akun media sosial tidak ditemukan." };
      }

      await prisma.socialLink.update({
        where: { id },
        data: parsed.data,
      });
    } else {
      const aggregate = await prisma.socialLink.aggregate({
        _max: { sortOrder: true },
      });
      const nextSortOrder = (aggregate._max.sortOrder ?? -1) + 1;

      await prisma.socialLink.create({
        data: {
          ...parsed.data,
          sortOrder: nextSortOrder,
        },
      });
    }

    revalidateAllSiteSettingViews();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal menyimpan tautan media sosial.",
    };
  }
}

export async function toggleSocialLinkActiveAction(
  id: number,
  isActive: boolean
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await checkAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  if (!Number.isInteger(id) || id <= 0 || typeof isActive !== "boolean") {
    return { ok: false, error: "Parameter status tidak valid." };
  }

  try {
    const existing = await prisma.socialLink.findUnique({ where: { id } });
    if (!existing) {
      return { ok: false, error: "Akun media sosial tidak ditemukan." };
    }

    await prisma.socialLink.update({
      where: { id },
      data: { isActive },
    });

    revalidateAllSiteSettingViews();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal memperbarui status tampil media sosial.",
    };
  }
}

export async function moveSocialLinkAction(
  id: number,
  direction: "up" | "down"
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await checkAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    (direction !== "up" && direction !== "down")
  ) {
    return { ok: false, error: "Permintaan perubahan urutan tidak valid." };
  }

  try {
    const moved = await prisma.$transaction(async (tx) => {
      const items = await tx.socialLink.findMany({
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: { id: true },
      });

      const currentIndex = items.findIndex((item) => item.id === id);
      if (currentIndex === -1) return false;

      const targetIndex =
        direction === "up" ? currentIndex - 1 : currentIndex + 1;
      if (targetIndex < 0 || targetIndex >= items.length) {
        return true;
      }

      const reordered = [...items];
      const [itemToMove] = reordered.splice(currentIndex, 1);
      reordered.splice(targetIndex, 0, itemToMove);

      await Promise.all(
        reordered.map((item, idx) =>
          tx.socialLink.update({
            where: { id: item.id },
            data: { sortOrder: idx },
          })
        )
      );
      return true;
    });

    if (!moved) {
      return { ok: false, error: "Akun media sosial tidak ditemukan." };
    }

    revalidateAllSiteSettingViews();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal mengubah urutan media sosial.",
    };
  }
}

export async function deleteSocialLinkAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  const sessionCheck = await checkAdminSession();
  if (!sessionCheck.ok) return sessionCheck;

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, error: "ID media sosial tidak valid." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.socialLink.delete({ where: { id } });
      const remaining = await tx.socialLink.findMany({
        orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
        select: { id: true },
      });
      await Promise.all(
        remaining.map((item, idx) =>
          tx.socialLink.update({
            where: { id: item.id },
            data: { sortOrder: idx },
          })
        )
      );
    });

    revalidateAllSiteSettingViews();
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal menghapus akun media sosial.",
    };
  }
}
