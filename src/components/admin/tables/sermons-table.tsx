"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { deleteSermonAction } from "@/lib/actions/admin-sermons";
import type { PublicSermon } from "@/lib/queries";
import { formatDateId } from "@/lib/utils";

export function SermonsTable({ sermons }: { sermons: PublicSermon[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] = React.useState<PublicSermon | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const columns: ColumnDef<PublicSermon>[] = [
    {
      accessorKey: "title",
      header: "Judul Ceramah",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.title}</span>
      ),
    },
    {
      id: "category",
      header: "Kategori",
      accessorFn: (row) => row.category.name,
      cell: ({ row }) => (
        <Badge variant="secondary">{row.original.category.name}</Badge>
      ),
    },
    {
      id: "media",
      header: "Media",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.youtubeId ? <Badge variant="outline">Video</Badge> : null}
          {row.original.audioPath ? <Badge variant="outline">Audio</Badge> : null}
          {row.original.materialPath ? <Badge variant="outline">PDF</Badge> : null}
        </div>
      ),
    },
    {
      accessorKey: "publishedAt",
      header: "Tanggal Terbit",
      cell: ({ row }) => formatDateId(row.original.publishedAt),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/ceramah/${row.original.id}`}>
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Ubah</span>
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setTargetDelete(row.original)}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Hapus</span>
          </Button>
        </div>
      ),
    },
  ];

  async function handleConfirmDelete() {
    if (!targetDelete) return;
    setIsDeleting(true);
    const result = await deleteSermonAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus ceramah",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Ceramah dihapus",
      description: "Data ceramah dan berkas unggahan terkait telah dihapus.",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Koleksi Ceramah</h1>
          <p className="text-sm text-muted-foreground">
            Kelola rekaman video YouTube, audio kajian, dan materi PDF.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/ceramah/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Ceramah</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={sermons}
        emptyMessage="Belum ada ceramah."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Ceramah"
        itemName={targetDelete?.title ?? ""}
        description={`Menghapus "${targetDelete?.title ?? ""}" juga menghapus berkas audio dan materi PDF yang terhubung.`}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
