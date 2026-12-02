"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Image as ImageIcon, Pencil, Plus, Trash2, Video } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { deleteGalleryAction } from "@/lib/actions/admin-content";
import type { PublicGalleryItem } from "@/lib/queries";
import { formatDateId } from "@/lib/utils";

export function GalleryTable({ items }: { items: PublicGalleryItem[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] =
    React.useState<PublicGalleryItem | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const columns: ColumnDef<PublicGalleryItem>[] = [
    {
      accessorKey: "type",
      header: "Tipe",
      cell: ({ row }) =>
        row.original.type === "PHOTO" ? (
          <Badge variant="secondary">
            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Foto</span>
          </Badge>
        ) : (
          <Badge variant="outline">
            <Video className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Video</span>
          </Badge>
        ),
    },
    {
      accessorKey: "title",
      header: "Judul",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.title}</span>
      ),
    },
    {
      accessorKey: "caption",
      header: "Keterangan",
      enableSorting: false,
      cell: ({ row }) => (
        <span className="line-clamp-2 max-w-xs text-sm text-muted-foreground">
          {row.original.caption || "-"}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Ditambahkan",
      cell: ({ row }) => formatDateId(row.original.createdAt),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/galeri/${row.original.id}`}>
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
    const result = await deleteGalleryAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus item galeri",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Item galeri dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Galeri Kegiatan</h1>
          <p className="text-sm text-muted-foreground">
            Kelola dokumentasi foto dan video YouTube kegiatan dakwah.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/galeri/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Galeri</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={items}
        emptyMessage="Belum ada item galeri."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Item Galeri"
        itemName={targetDelete?.title ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
