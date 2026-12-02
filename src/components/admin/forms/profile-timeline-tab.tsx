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
import { saveProfileTimelineAction } from "@/lib/actions/admin-profile";
import type { PublicProfileTimelineItem } from "@/lib/queries";
import {
  profileTimelineListSchema,
  type ProfileTimelineListInput,
} from "@/lib/validations/profile";

interface ProfileTimelineTabProps {
  type: "JOURNEY" | "EDUCATION";
  title: string;
  description: string;
  addButtonLabel: string;
  saveButtonLabel: string;
  emptyLabel: string;
  initialItems: PublicProfileTimelineItem[];
}

export function ProfileTimelineTab({
  type,
  title,
  description,
  addButtonLabel,
  saveButtonLabel,
  emptyLabel,
  initialItems,
}: ProfileTimelineTabProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [deleteIndex, setDeleteIndex] = React.useState<number | null>(null);

  const form = useForm<ProfileTimelineListInput>({
    resolver: zodResolver(profileTimelineListSchema),
    defaultValues: {
      items: initialItems.map((item) => ({
        year: item.year,
        title: item.title,
        place: item.place,
        description: item.description,
      })),
    },
  });

  const { fields, append, remove, swap } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: ProfileTimelineListInput) {
    const result = await saveProfileTimelineAction(type, values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: `Gagal menyimpan ${title.toLowerCase()}`,
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: `${title} disimpan`,
    });
    router.refresh();
  }

  const targetItemTitle =
    deleteIndex !== null
      ? form.getValues(`items.${deleteIndex}.title`) || `Baris #${deleteIndex + 1}`
      : "";

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={() =>
            append({ year: "", title: "", place: "", description: "" })
          }
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{addButtonLabel}</span>
        </Button>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            {fields.length === 0 ? (
              <div className="rounded-lg border border-dashed bg-secondary/20 p-8 text-center text-sm text-muted-foreground">
                {emptyLabel}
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
                        Urutan #{index + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Pindahkan baris ${index + 1} ke atas`}
                          disabled={isSubmitting || index === 0}
                          onClick={() => swap(index, index - 1)}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Pindahkan baris ${index + 1} ke bawah`}
                          disabled={isSubmitting || index === fields.length - 1}
                          onClick={() => swap(index, index + 1)}
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Hapus baris ${index + 1}`}
                          disabled={isSubmitting}
                          onClick={() => setDeleteIndex(index)}
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-12">
                      <FormField
                        control={form.control}
                        name={`items.${index}.year`}
                        render={({ field }) => (
                          <FormItem className="sm:col-span-3">
                            <FormLabel>Tahun</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="2008"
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
                        name={`items.${index}.title`}
                        render={({ field }) => (
                          <FormItem className="sm:col-span-5">
                            <FormLabel>Judul / Kegiatan</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Merintis Pengajian Serambi Kampung"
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
                        name={`items.${index}.place`}
                        render={({ field }) => (
                          <FormItem className="sm:col-span-4">
                            <FormLabel>Tempat / Lembaga</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Masjid Al-Hidayah, Klaten"
                                disabled={isSubmitting}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name={`items.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Penjelasan</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={2}
                              placeholder="Deskripsi singkat kegiatan atau jenjang..."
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
                saveButtonLabel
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
        title="Hapus Baris Linimasa"
        itemName={targetItemTitle}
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
