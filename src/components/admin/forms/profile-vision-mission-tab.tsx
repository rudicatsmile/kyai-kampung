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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveProfileVisionMissionAction } from "@/lib/actions/admin-profile";
import type { PublicProfileData } from "@/lib/queries";
import {
  profileVisionMissionSchema,
  type ProfileVisionMissionInput,
} from "@/lib/validations/profile";

export function ProfileVisionMissionTab({
  initialData,
}: {
  initialData: PublicProfileData;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [deleteIndex, setDeleteIndex] = React.useState<number | null>(null);

  const form = useForm<ProfileVisionMissionInput>({
    resolver: zodResolver(profileVisionMissionSchema),
    defaultValues: {
      vision: initialData.visiMisi.visi,
      missions: initialData.visiMisi.misi.map((content) => ({ content })),
    },
  });

  const { fields, append, remove, swap } = useFieldArray({
    control: form.control,
    name: "missions",
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: ProfileVisionMissionInput) {
    const result = await saveProfileVisionMissionAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan visi dan misi",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Visi dan misi disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Visi dan Misi Dakwah</CardTitle>
        <CardDescription>
          Kelola kalimat visi utama dan daftar poin misi dakwah pada halaman /profil.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <FormField
              control={form.control}
              name="vision"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visi Dakwah</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      placeholder="Tuliskan visi dakwah..."
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">
                  Daftar Poin Misi
                </p>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  onClick={() => append({ content: "" })}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Tambah Poin Misi</span>
                </Button>
              </div>

              {fields.length === 0 ? (
                <div className="rounded-lg border border-dashed bg-secondary/20 p-6 text-center text-sm text-muted-foreground">
                  Belum ada poin misi. Klik Tambah Poin Misi untuk menambahkan.
                </div>
              ) : (
                <div className="space-y-3">
                  {fields.map((fieldItem, index) => (
                    <div
                      key={fieldItem.id}
                      className="space-y-3 rounded-lg border bg-background p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-primary">
                          Misi #{index + 1}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label={`Pindahkan misi ${index + 1} ke atas`}
                            disabled={isSubmitting || index === 0}
                            onClick={() => swap(index, index - 1)}
                          >
                            <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label={`Pindahkan misi ${index + 1} ke bawah`}
                            disabled={isSubmitting || index === fields.length - 1}
                            onClick={() => swap(index, index + 1)}
                          >
                            <ArrowDown className="h-4 w-4" aria-hidden="true" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            aria-label={`Hapus misi ${index + 1}`}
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
                        name={`missions.${index}.content`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="sr-only">
                              Isi Misi #{index + 1}
                            </FormLabel>
                            <FormControl>
                              <Textarea
                                rows={2}
                                placeholder="Tuliskan kalimat misi..."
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
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                "Simpan Visi dan Misi"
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
        title="Hapus Poin Misi"
        itemName={deleteIndex !== null ? `Misi #${deleteIndex + 1}` : ""}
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
