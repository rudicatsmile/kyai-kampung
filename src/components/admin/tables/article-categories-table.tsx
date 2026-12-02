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
import { useToast } from "@/components/ui/use-toast";
import {
  deleteArticleCategoryAction,
  saveArticleCategoryAction,
} from "@/lib/actions/admin-articles";
import {
  articleCategorySchema,
  type ArticleCategoryInput,
} from "@/lib/validations/admin";

export interface ArticleCategoryRow {
  id: number;
  name: string;
  slug: string;
  articleCount: number;
}

export function ArticleCategoriesTable({
  categories,
}: {
  categories: ArticleCategoryRow[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<ArticleCategoryRow | null>(null);
  const [targetDelete, setTargetDelete] =
    React.useState<ArticleCategoryRow | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const form = useForm<ArticleCategoryInput>({
    resolver: zodResolver(articleCategorySchema),
    defaultValues: { name: "" },
  });

  function openCreateDialog() {
    setEditing(null);
    form.reset({ name: "" });
    setDialogOpen(true);
  }

  function openEditDialog(category: ArticleCategoryRow) {
    setEditing(category);
    form.reset({ name: category.name });
    setDialogOpen(true);
  }

  async function onSubmit(values: ArticleCategoryInput) {
    const result = await saveArticleCategoryAction(values, editing?.id);
    if (!result.ok) {
      form.setError("name", { message: result.error });
      return;
    }
    toast({
      variant: "success",
      title: editing
        ? "Kategori artikel diperbarui"
        : "Kategori artikel ditambahkan",
    });
    setDialogOpen(false);
    router.refresh();
  }

  async function handleConfirmDelete() {
    if (!targetDelete) return;
    setIsDeleting(true);
    const result = await deleteArticleCategoryAction(targetDelete.id);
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
      title: "Kategori artikel dihapus",
    });
    setTargetDelete(null);
    router.refresh();
  }

  const columns: ColumnDef<ArticleCategoryRow>[] = [
    {
      accessorKey: "name",
      header: "Nama Kategori",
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
      accessorKey: "articleCount",
      header: "Jumlah Artikel",
      cell: ({ row }) => (
        <Badge variant="secondary">{row.original.articleCount} artikel</Badge>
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
              if (row.original.articleCount > 0) {
                toast({
                  variant: "destructive",
                  title: "Kategori masih digunakan",
                  description: `Kategori "${row.original.name}" masih memiliki ${row.original.articleCount} artikel dan tidak boleh dihapus.`,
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
          <h1 className="font-serif text-heading-2 font-bold">Kategori Artikel</h1>
          <p className="text-sm text-muted-foreground">
            Kategori yang masih memiliki artikel tidak dapat dihapus.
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
        emptyMessage="Belum ada kategori artikel."
      />

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Ubah Kategori Artikel" : "Tambah Kategori Artikel"}
            </DialogTitle>
            <DialogDescription>
              Kategori dipakai untuk mengelompokkan tulisan di halaman Artikel.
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
                        placeholder="Contoh: Keluarga"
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
        title="Hapus Kategori Artikel"
        itemName={targetDelete?.name ?? ""}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
