"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveEventAction } from "@/lib/actions/admin-events";
import type { PublicEvent } from "@/lib/queries";
import { toWibDateTimeLocalInput } from "@/lib/utils";
import { eventSchema, type EventInput } from "@/lib/validations/admin";

export function EventForm({ initialData }: { initialData?: PublicEvent }) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<EventInput>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      startAt: initialData
        ? toWibDateTimeLocalInput(initialData.startAt)
        : toWibDateTimeLocalInput(new Date()),
      venue: initialData?.venue ?? "",
      city: initialData?.city ?? "",
      description: initialData?.description ?? "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: EventInput) {
    const result = await saveEventAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan jadwal",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Jadwal diperbarui" : "Jadwal ditambahkan",
    });
    router.push("/admin/jadwal");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/jadwal">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Jadwal Ceramah" : "Tambah Jadwal Ceramah"}
        </h1>
      </div>

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Jadwal</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Kajian Subuh Keluarga Sakinah"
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
                name="startAt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tanggal dan Jam Mulai (WIB)</FormLabel>
                    <FormControl>
                      <Input type="datetime-local" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormDescription>
                      Jadwal sebelum 00.00 WIB hari ini otomatis masuk daftar Arsip.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="venue"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tempat / Masjid</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Contoh: Masjid Al-Hidayah"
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
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kota / Kabupaten</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Contoh: Boyolali"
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
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi (Opsional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Keterangan singkat acara (maksimal 500 karakter)"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex flex-wrap gap-3 pt-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    "Simpan Jadwal"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/jadwal">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
