"use server";

import { revalidatePath } from "next/cache";
import { profilConfig } from "@/config/profil";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicProfile } from "@/lib/revalidation";
import { deleteUploadedFile } from "@/lib/uploads";
import {
  profileBiographySchema,
  profileTimelineListSchema,
  profileValuesListSchema,
  profileVisionMissionSchema,
  type ProfileBiographyInput,
  type ProfileTimelineListInput,
  type ProfileValuesListInput,
  type ProfileVisionMissionInput,
} from "@/lib/validations/profile";

export async function saveProfileBiographyAction(
  input: ProfileBiographyInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }

  const parsed = profileBiographySchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data biografi tidak valid.",
    };
  }

  const nextPortrait = parsed.data.portraitPath || null;

  try {
    const existing = await prisma.profile.findUnique({ where: { id: 1 } });

    await prisma.profile.upsert({
      where: { id: 1 },
      update: {
        fullName: parsed.data.fullName,
        nickname: parsed.data.nickname,
        origin: parsed.data.origin,
        portraitPath: nextPortrait,
        portraitAlt: parsed.data.portraitAlt,
        biography: parsed.data.biography,
      },
      create: {
        id: 1,
        fullName: parsed.data.fullName,
        nickname: parsed.data.nickname,
        origin: parsed.data.origin,
        portraitPath: nextPortrait,
        portraitAlt: parsed.data.portraitAlt,
        biography: parsed.data.biography,
        vision: profilConfig.visiMisi.visi,
      },
    });

    if (existing?.portraitPath && existing.portraitPath !== nextPortrait) {
      await deleteUploadedFile(existing.portraitPath);
    }

    revalidatePublicProfile();
    revalidatePath("/admin/profil");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan bagian biografi profil." };
  }
}

export async function saveProfileTimelineAction(
  type: "JOURNEY" | "EDUCATION",
  input: ProfileTimelineListInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }

  if (type !== "JOURNEY" && type !== "EDUCATION") {
    return { ok: false, error: "Tipe linimasa tidak valid." };
  }

  const parsed = profileTimelineListSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data linimasa tidak valid.",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.profileTimelineItem.deleteMany({ where: { type } });
      if (parsed.data.items.length > 0) {
        await tx.profileTimelineItem.createMany({
          data: parsed.data.items.map((item, idx) => ({
            type,
            year: item.year,
            title: item.title,
            place: item.place,
            description: item.description,
            sortOrder: idx,
          })),
        });
      }
    });

    revalidatePublicProfile();
    revalidatePath("/admin/profil");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan linimasa profil." };
  }
}

export async function saveProfileVisionMissionAction(
  input: ProfileVisionMissionInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }

  const parsed = profileVisionMissionSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data visi dan misi tidak valid.",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.profile.upsert({
        where: { id: 1 },
        update: { vision: parsed.data.vision },
        create: {
          id: 1,
          fullName: profilConfig.fullName,
          nickname: profilConfig.nickname,
          origin: profilConfig.origin,
          portraitPath: profilConfig.portraitImage,
          portraitAlt: profilConfig.portraitAlt,
          biography: profilConfig.biografi.join("\n\n"),
          vision: parsed.data.vision,
        },
      });

      await tx.profileMission.deleteMany({});
      if (parsed.data.missions.length > 0) {
        await tx.profileMission.createMany({
          data: parsed.data.missions.map((item, idx) => ({
            content: item.content,
            sortOrder: idx,
          })),
        });
      }
    });

    revalidatePublicProfile();
    revalidatePath("/admin/profil");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan visi dan misi." };
  }
}

export async function saveProfileValuesAction(
  input: ProfileValuesListInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return {
      ok: false,
      error: "Sesi pengelola tidak aktif. Silakan login kembali.",
    };
  }

  const parsed = profileValuesListSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error:
        parsed.error.issues[0]?.message ?? "Data nilai-nilai utama tidak valid.",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.profileValue.deleteMany({});
      if (parsed.data.items.length > 0) {
        await tx.profileValue.createMany({
          data: parsed.data.items.map((item, idx) => ({
            title: item.title,
            description: item.description,
            sortOrder: idx,
          })),
        });
      }
    });

    revalidatePublicProfile();
    revalidatePath("/admin/profil");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan nilai-nilai utama." };
  }
}
