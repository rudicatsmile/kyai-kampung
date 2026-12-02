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
import { deleteArticleAction } from "@/lib/actions/admin-articles";
import type { PublicArticle } from "@/lib/queries";
import { formatDateId } from "@/lib/utils";

export function ArticlesTable({ articles }: { articles: PublicArticle[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [targetDelete, setTargetDelete] = React.useState<PublicArticle | null>(
    null
  );
  const [isDeleting, setIsDeleting] = React.useState(false);

  const columns: ColumnDef<PublicArticle>[] = [
    {
      accessorKey: "title",
      header: "Judul Artikel",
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
      id: "tags",
      header: "Tag",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex flex-wrap gap-1">
          {row.original.tags.map((tag) => (
            <Badge key={tag.id} variant="outline">
              #{tag.name}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      accessorKey: "publishedAt",
      header: "Terbit",
      cell: ({ row }) => formatDateId(row.original.publishedAt),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/artikel/${row.original.id}`}>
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
    const result = await deleteArticleAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menghapus artikel",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: "Artikel dihapus",
      description: "Artikel dan gambar sampulnya telah dihapus.",
    });
    setTargetDelete(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Artikel Dakwah</h1>
          <p className="text-sm text-muted-foreground">
            Kelola tulisan dakwah, kategori, tag, dan gambar sampul.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/artikel/baru">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Tulis Artikel</span>
          </Link>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={articles}
        emptyMessage="Belum ada artikel."
      />

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Artikel"
        itemName={targetDelete?.title ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
