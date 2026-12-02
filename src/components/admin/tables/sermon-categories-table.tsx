"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ColumnDef } from "@tanstack/react-table";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { DataTable } from "@/components/admin/data-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import {
  deleteSermonCategoryAction,
  saveSermonCategoryAction,
} from "@/lib/actions/admin-sermons";
import type { PlaylistSummary } from "@/lib/queries";
import {
  sermonCategorySchema,
  type SermonCategoryInput,
} from "@/lib/validations/admin";

export function SermonCategoriesTable({
  categories,
}: {
  categories: PlaylistSummary[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<PlaylistSummary | null>(null);
  const [targetDelete, setTargetDelete] =
    React.useState<PlaylistSummary | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const form = useForm<SermonCategoryInput>({
    resolver: zodResolver(sermonCategorySchema),
    defaultValues: { name: "", description: "" },
  });

  function openCreateDialog() {
    setEditing(null);
    form.reset({ name: "", description: "" });
    setDialogOpen(true);
  }

  function openEditDialog(category: PlaylistSummary) {
    setEditing(category);
    form.reset({
      name: category.name,
      description: category.description ?? "",
    });
    setDialogOpen(true);
  }

  async function onSubmit(values: SermonCategoryInput) {
    const result = await saveSermonCategoryAction(values, editing?.id);
    if (!result.ok) {
      form.setError("name", { message: result.error });
      return;
    }
    toast({
      variant: "success",
      title: editing
        ? "Kategori ceramah diperbarui"
        : "Kategori ceramah ditambahkan",
    });
    setDialogOpen(false);
    router.refresh();
  }

  async function handleConfirmDelete() {
    if (!targetDelete) return;
    setIsDeleting(true);
    const result = await deleteSermonCategoryAction(targetDelete.id);
    setIsDeleting(false);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Tidak dapat menghapus kategori",
        description: result.error,
      });
      setTargetDelete(null);
      return;
    }
    toast({
      variant: "success",
      title: "Kategori ceramah dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  const columns: ColumnDef<PlaylistSummary>[] = [
    {
      accessorKey: "name",
      header: "Nama Kategori / Playlist",
      cell: ({ row }) => (
        <span className="font-medium text-foreground">{row.original.name}</span>
      ),
    },
    {
      accessorKey: "slug",
      header: "Slug",
      cell: ({ row }) => (
        <span className="text-xs text-muted-foreground">{row.original.slug}</span>
      ),
    },
    {
      accessorKey: "description",
      header: "Deskripsi",
      enableSorting: false,
      cell: ({ row }) => (
        <span className="line-clamp-2 max-w-xs text-sm text-muted-foreground">
          {row.original.description || "-"}
        </span>
      ),
    },
    {
      accessorKey: "sermonCount",
      header: "Jumlah Ceramah",
      cell: ({ row }) => (
        <Badge variant="secondary">{row.original.sermonCount} ceramah</Badge>
      ),
    },
    {
      id: "actions",
      header: "Aksi",
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => openEditDialog(row.original)}
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
            <span>Ubah</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              if (row.original.sermonCount > 0) {
                toast({
                  variant: "destructive",
                  title: "Kategori masih digunakan",
                  description: `Kategori "${row.original.name}" masih memiliki ${row.original.sermonCount} ceramah dan tidak boleh dihapus.`,
                });
                return;
              }
              setTargetDelete(row.original);
            }}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Hapus</span>
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">
            Kategori Ceramah dan Playlist
          </h1>
          <p className="text-sm text-muted-foreground">
            Kategori yang masih memiliki ceramah tidak dapat dihapus.
          </p>
        </div>
        <Button type="button" onClick={openCreateDialog}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Kategori</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={categories}
        emptyMessage="Belum ada kategori ceramah."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Ubah Kategori Ceramah" : "Tambah Kategori Ceramah"}
            </DialogTitle>
            <DialogDescription>
              Kategori ini otomatis tampil sebagai tema filter dan playlist publik.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Kategori</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Akhlak"
                        disabled={form.formState.isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi (Opsional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Keterangan singkat tema playlist (maksimal 300 karakter)"
                        disabled={form.formState.isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDialogOpen(false)}
                  disabled={form.formState.isSubmitting}
                >
                  Batal
                </Button>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    "Simpan"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog
        open={Boolean(targetDelete)}
        onOpenChange={(open) => {
          if (!open) setTargetDelete(null);
        }}
        title="Hapus Kategori Ceramah"
        itemName={targetDelete?.name ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
