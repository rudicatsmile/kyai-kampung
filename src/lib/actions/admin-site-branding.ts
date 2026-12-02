"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicBranding } from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import {
  siteBrandingSchema,
  type SiteBrandingInput,
} from "@/lib/validations/site-branding";

export async function saveSiteBrandingAction(
  input: SiteBrandingInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }

  const parsed = siteBrandingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? "Data logo dan favicon tidak valid.",
    };
  }

  const nextLogoPath = parsed.data.logoPath?.trim() || null;
  const nextFaviconPath = parsed.data.faviconPath?.trim() || null;

  try {
    const existing = await prisma.siteBranding.findUnique({
      where: { id: 1 },
      select: { logoPath: true, faviconPath: true },
    });

    await prisma.siteBranding.upsert({
      where: { id: 1 },
      update: {
        logoPath: nextLogoPath,
        logoAlt: parsed.data.logoAlt,
        showBrandText: parsed.data.showBrandText,
        faviconPath: nextFaviconPath,
      },
      create: {
        id: 1,
        logoPath: nextLogoPath,
        logoAlt: parsed.data.logoAlt,
        showBrandText: parsed.data.showBrandText,
        faviconPath: nextFaviconPath,
      },
    });

    if (existing?.logoPath && existing.logoPath !== nextLogoPath) {
      await deleteUploadedFile(existing.logoPath);
    }

    if (existing?.faviconPath && existing.faviconPath !== nextFaviconPath) {
      await deleteUploadedFile(existing.faviconPath);
    }

    revalidatePublicBranding();
    revalidatePath("/admin/identitas");
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Gagal menyimpan pengaturan logo dan favicon.",
    };
  }
}
