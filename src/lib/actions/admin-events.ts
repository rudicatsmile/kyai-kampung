"use server";

import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth-guard";
import { prisma } from "@/lib/prisma";
import { revalidatePublicEvents } from "@/lib/revalidation";
import { fromWibDateTimeLocalInput } from "@/lib/utils";
import { eventSchema, type EventInput } from "@/lib/validations/admin";

export async function saveEventAction(
  input: EventInput,
  id?: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  const parsed = eventSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Data jadwal tidak valid.",
    };
  }

  const startAt = fromWibDateTimeLocalInput(parsed.data.startAt);
  if (Number.isNaN(startAt.getTime())) {
    return { ok: false, error: "Format tanggal dan jam tidak valid." };
  }

  try {
    if (id !== undefined) {
      await prisma.event.update({
        where: { id },
        data: {
          title: parsed.data.title,
          startAt,
          venue: parsed.data.venue,
          city: parsed.data.city,
          description: parsed.data.description || null,
        },
      });
    } else {
      await prisma.event.create({
        data: {
          title: parsed.data.title,
          startAt,
          venue: parsed.data.venue,
          city: parsed.data.city,
          description: parsed.data.description || null,
        },
      });
    }

    revalidatePublicEvents();
    revalidatePath("/admin/jadwal");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menyimpan jadwal ke database." };
  }
}

export async function deleteEventAction(
  id: number
): Promise<{ ok: boolean; error?: string }> {
  try {
    await requireAdminSession();
  } catch {
    return { ok: false, error: "Sesi pengelola tidak aktif. Silakan login kembali." };
  }

  try {
    await prisma.event.delete({ where: { id } });
    revalidatePublicEvents();
    revalidatePath("/admin/jadwal");
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal menghapus jadwal." };
  }
}
