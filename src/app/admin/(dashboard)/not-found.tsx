import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminNotFound() {
  return (
    <div className="mx-auto max-w-lg space-y-4 rounded-xl border bg-card p-8 text-center shadow-card">
      <h1 className="font-serif text-heading-2 font-bold">
        Data Admin Tidak Ditemukan
      </h1>
      <p className="text-sm text-muted-foreground">
        Data yang Anda cari sudah dihapus atau tidak tersedia.
      </p>
      <Button asChild>
        <Link href="/admin/jadwal">Kembali ke Daftar Jadwal</Link>
      </Button>
    </div>
  );
}
