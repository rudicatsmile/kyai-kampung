"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { getLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";
import {
  invitationSchema,
  normalizePhoneContact,
  type InvitationInput,
} from "@/lib/validations/invitation";
import {
  newsletterSchema,
  type NewsletterInput,
} from "@/lib/validations/newsletter";

export async function submitInvitationAction(
  input: InvitationInput
): Promise<{ ok: boolean; error?: string }> {
  const locale = await getLocale();

  if (input.website && input.website.trim().length > 0) {
    return { ok: true };
  }

  const headerStore = await headers();
  const ip = extractClientIp(headerStore);
  const rate = checkRateLimit("invitation", ip);
  if (!rate.allowed) {
    return {
      ok: false,
      error:
        locale === "en"
          ? "Too many requests from your address. Please wait a few minutes before trying again."
          : "Terlalu banyak kiriman dari alamat Anda. Silakan tunggu beberapa menit lalu coba lagi.",
    };
  }

  const parsed = invitationSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        (locale === "en"
          ? "Please check your invitation entries."
          : "Periksa kembali isian formulir undangan Anda."),
    };
  }

  try {
    const normalizedContact = normalizePhoneContact(parsed.data.contact);
    const eventDate = new Date(`${parsed.data.eventDate}T00:00:00.000Z`);

    await prisma.invitation.create({
      data: {
        name: parsed.data.name,
        contact: normalizedContact,
        eventDate,
        location: parsed.data.location,
      },
    });

    revalidatePath("/admin/undangan");
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        locale === "en"
          ? "Failed to save invitation request."
          : "Permintaan gagal disimpan. Silakan coba lagi.",
    };
  }
}

export async function submitNewsletterAction(
  input: NewsletterInput
): Promise<{ ok: boolean; error?: string }> {
  const locale = await getLocale();

  if (input.company && input.company.trim().length > 0) {
    return { ok: true };
  }

  const headerStore = await headers();
  const ip = extractClientIp(headerStore);
  const rate = checkRateLimit("newsletter", ip);
  if (!rate.allowed) {
    return {
      ok: false,
      error:
        locale === "en"
          ? "Too many requests from your address. Please wait a few minutes."
          : "Terlalu banyak percobaan. Silakan tunggu beberapa menit.",
    };
  }

  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ??
        (locale === "en"
          ? "Please enter a valid email address."
          : "Format alamat email tidak valid."),
    };
  }

  try {
    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    await prisma.subscriber.upsert({
      where: { email: normalizedEmail },
      update: {},
      create: { email: normalizedEmail },
    });

    revalidatePath("/admin/subscriber");
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        locale === "en"
          ? "Could not record email. Please try again."
          : "Gagal mencatat email. Silakan coba lagi.",
    };
  }
}
