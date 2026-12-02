"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { saveProfileValuesAction } from "@/lib/actions/admin-profile";
import type { PublicProfileValueItem } from "@/lib/queries";
import {
  profileValuesListSchema,
  type ProfileValuesListInput,
} from "@/lib/validations/profile";

export function ProfileValuesTab({
  initialItems,
}: {
  initialItems: PublicProfileValueItem[];
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [deleteIndex, setDeleteIndex] = React.useState<number | null>(null);

  const form = useForm<ProfileValuesListInput>({
    resolver: zodResolver(profileValuesListSchema),
    defaultValues: {
      items: initialItems.map((item) => ({
        title: item.title,
        description: item.description,
      })),
    },
  });

  const { fields, append, remove, swap } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: ProfileValuesListInput) {
    const result = await saveProfileValuesAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan nilai-nilai utama",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Nilai-nilai utama disimpan",
    });
    router.refresh();
  }

  const targetTitle =
    deleteIndex !== null
      ? form.getValues(`items.${deleteIndex}.title`) || `Nilai #${deleteIndex + 1}`
      : "";

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle>Nilai-Nilai Utama</CardTitle>
          <CardDescription>
            Atur daftar prinsip dan nilai yang dipegang dalam berdakwah.
          </CardDescription>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={() => append({ title: "", description: "" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Nilai</span>
        </Button>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            {fields.length === 0 ? (
              <div className="rounded-lg border border-dashed bg-secondary/20 p-8 text-center text-sm text-muted-foreground">
                Belum ada nilai utama. Klik Tambah Nilai untuk menambahkan.
              </div>
            ) : (
              <div className="space-y-4">
                {fields.map((fieldItem, index) => (
                  <div
                    key={fieldItem.id}
                    className="space-y-4 rounded-lg border bg-background p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
                      <span className="text-sm font-semibold text-primary">
                        Nilai #{index + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Pindahkan nilai ${index + 1} ke atas`}
                          disabled={isSubmitting || index === 0}
                          onClick={() => swap(index, index - 1)}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Pindahkan nilai ${index + 1} ke bawah`}
                          disabled={isSubmitting || index === fields.length - 1}
                          onClick={() => swap(index, index + 1)}
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Hapus nilai ${index + 1}`}
                          disabled={isSubmitting}
                          onClick={() => setDeleteIndex(index)}
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>

                    <FormField
                      control={form.control}
                      name={`items.${index}.title`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Judul Nilai</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Contoh: Bahasa yang Sederhana"
                              disabled={isSubmitting}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`items.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Penjelasan</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={2}
                              placeholder="Uraian singkat nilai yang dipegang..."
                              disabled={isSubmitting}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                ))}
              </div>
            )}

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                "Simpan Nilai-Nilai"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>

      <DeleteConfirmDialog
        open={deleteIndex !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteIndex(null);
        }}
        title="Hapus Nilai Utama"
        itemName={targetTitle}
        onConfirm={() => {
          if (deleteIndex !== null) {
            remove(deleteIndex);
            setDeleteIndex(null);
          }
        }}
      />
    </Card>
  );
}
