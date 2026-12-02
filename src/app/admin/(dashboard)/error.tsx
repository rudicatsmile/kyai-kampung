"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg space-y-4 rounded-xl border bg-card p-8 text-center shadow-card">
      <h1 className="font-serif text-heading-2 font-bold">
        Terjadi Kendala di Panel Admin
      </h1>
      <p className="text-sm text-muted-foreground">
        Silakan muat ulang halaman atau kembali ke daftar jadwal.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Button type="button" onClick={reset}>
          Muat Ulang
        </Button>
        <Button asChild variant="outline">
          <Link href="/admin/jadwal">Kembali ke Jadwal</Link>
        </Button>
      </div>
    </div>
  );
}
