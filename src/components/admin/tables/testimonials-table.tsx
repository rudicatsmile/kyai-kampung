"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable } from "@/components/admin/data-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { deleteTestimonialAction } from "@/lib/actions/admin-content";
import type { PublicTestimonial } from "@/lib/queries";
import { formatDateId } from "@/lib/utils";

export function TestimonialsTable({
  testimonials,
}: {
  testimonials: PublicTestimonial[];
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] =
    React.useState<PublicTestimonial | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const columns: ColumnDef<PublicTestimonial>[] = [
    {
      accessorKey: "name",
      header: "Nama",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "origin",
      header: "Asal / Keterangan",
    },
    {
      accessorKey: "message",
      header: "Kutipan",
      enableSorting: false,
      cell: ({ row }) => (
        <span className="line-clamp-2 max-w-md text-sm text-muted-foreground">
          {row.original.message}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Tanggal",
      cell: ({ row }) => formatDateId(row.original.createdAt),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/testimoni/${row.original.id}`}>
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
    const result = await deleteTestimonialAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus testimoni",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Testimoni dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Testimoni Jamaah</h1>
          <p className="text-sm text-muted-foreground">
            Kelola kata-kata dan kesan jamaah yang tampil di situs publik.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/testimoni/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Testimoni</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={testimonials}
        emptyMessage="Belum ada testimoni."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Testimoni"
        itemName={targetDelete?.name ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
