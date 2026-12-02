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
import { deleteBookAction } from "@/lib/actions/admin-content";
import type { PublicBook } from "@/lib/queries";

export function BooksTable({ books }: { books: PublicBook[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] = React.useState<PublicBook | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const columns: ColumnDef<PublicBook>[] = [
    {
      accessorKey: "title",
      header: "Judul Karya / Buku",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.title}</span>
      ),
    },
    {
      accessorKey: "year",
      header: "Tahun",
      cell: ({ row }) => row.original.year ?? "-",
    },
    {
      accessorKey: "description",
      header: "Deskripsi",
      enableSorting: false,
      cell: ({ row }) => (
        <span className="line-clamp-2 max-w-md text-sm text-muted-foreground">
          {row.original.description}
        </span>
      ),
    },
    {
      id: "cover",
      header: "Sampul",
      enableSorting: false,
      cell: ({ row }) => (
        <Badge variant={row.original.coverPath ? "secondary" : "outline"}>
          {row.original.coverPath ? "Tersedia" : "Belum ada"}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/buku/${row.original.id}`}>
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
    const result = await deleteBookAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus buku",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Karya / buku dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Karya dan Buku</h1>
          <p className="text-sm text-muted-foreground">
            Kelola daftar buku dan karya dakwah Kyai Kampung.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/buku/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Karya</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={books}
        emptyMessage="Belum ada karya atau buku."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Karya dan Buku"
        itemName={targetDelete?.title ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
