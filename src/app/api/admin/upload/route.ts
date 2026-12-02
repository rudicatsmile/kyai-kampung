import { NextResponse } from "next/server";
import { getVerifiedAdminSession } from "@/lib/auth-guard";
import { saveUploadedFile, type UploadKind } from "@/lib/uploads";

export async function POST(request: Request) {
  const admin = await getVerifiedAdminSession();
  if (!admin) {
    return NextResponse.json(
      { ok: false, error: "Autentikasi pengelola diperlukan." },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const rawKind = formData.get("kind");
    const file = formData.get("file");

    if (
      rawKind !== "image" &&
      rawKind !== "pdf" &&
      rawKind !== "audio" &&
      rawKind !== "icon"
    ) {
      return NextResponse.json(
        { ok: false, error: "Jenis unggahan tidak valid." },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: "Berkas wajib disertakan." },
        { status: 400 }
      );
    }

    const kind: UploadKind = rawKind;
    const saved = await saveUploadedFile(kind, file);
    if (!saved.ok) {
      return NextResponse.json(
        { ok: false, error: saved.error },
        { status: 400 }
      );
    }

    return NextResponse.json({ ok: true, path: saved.path });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Gagal memproses berkas unggahan." },
      { status: 500 }
    );
  }
}
