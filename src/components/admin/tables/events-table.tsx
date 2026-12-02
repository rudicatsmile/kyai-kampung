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
import { deleteEventAction } from "@/lib/actions/admin-events";
import type { PublicEvent } from "@/lib/queries";
import { formatDateTimeWib, getTodayStartWib } from "@/lib/utils";

export function EventsTable({ events }: { events: PublicEvent[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] = React.useState<PublicEvent | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const todayStart = getTodayStartWib();

  const columns: ColumnDef<PublicEvent>[] = [
    {
      accessorKey: "title",
      header: "Judul Jadwal",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.title}</span>
      ),
    },
    {
      accessorKey: "startAt",
      header: "Waktu (WIB)",
      cell: ({ row }) => formatDateTimeWib(row.original.startAt),
    },
    {
      accessorKey: "venue",
      header: "Tempat",
    },
    {
      accessorKey: "city",
      header: "Kota",
    },
    {
      id: "status",
      header: "Bagian Publik",
      enableSorting: false,
      cell: ({ row }) => {
        const isUpcoming = new Date(row.original.startAt) >= todayStart;
        return (
          <Badge variant={isUpcoming ? "success" : "secondary"}>
            {isUpcoming ? "Akan Datang" : "Arsip"}
          </Badge>
        );
      },
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/jadwal/${row.original.id}`}>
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
    const result = await deleteEventAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus jadwal",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Jadwal dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Jadwal Ceramah</h1>
          <p className="text-sm text-muted-foreground">
            Kelola agenda kajian yang akan datang dan arsip jadwal lampau.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/jadwal/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tambah Jadwal</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={events}
        emptyMessage="Belum ada jadwal ceramah."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Jadwal Ceramah"
        itemName={targetDelete?.title ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
