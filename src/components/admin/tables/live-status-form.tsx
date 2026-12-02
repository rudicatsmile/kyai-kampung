"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Radio } from "lucide-react";
import { useForm } from "react-hook-form";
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { updateLiveStatusAction } from "@/lib/actions/admin-content";
import type { PublicLiveStatus } from "@/lib/queries";
import {
  liveStatusSchema,
  type LiveStatusInput,
} from "@/lib/validations/admin";

export function LiveStatusForm({
  initialData,
}: {
  initialData: PublicLiveStatus;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<LiveStatusInput>({
    resolver: zodResolver(liveStatusSchema),
    defaultValues: {
      isLive: initialData.isLive,
      title: initialData.title ?? "",
      youtubeUrl: initialData.youtubeUrl ?? "",
    },
  });

  const isLiveWatch = form.watch("isLive");
  const titleWatch = form.watch("title");
  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: LiveStatusInput) {
    const result = await updateLiveStatusAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal memperbarui status live",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Status live disimpan",
      description: values.isLive
        ? "Lencana LIVE kini aktif di header situs publik."
        : "Lencana LIVE dimatikan dan tidak tampil di situs publik.",
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-heading-2 font-bold">
          Indikator Live Streaming
        </h1>
        <p className="text-sm text-muted-foreground">
          Nyalakan secara manual saat siaran langsung YouTube dimulai, dan matikan setelah selesai.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Pengaturan Siaran Langsung</CardTitle>
            <CardDescription>
              Ketika aktif, tautan lencana LIVE tampil di header semua halaman publik.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
                <FormField
                  control={form.control}
                  name="isLive"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5 pr-4">
                        <FormLabel className="text-base">Sedang Live</FormLabel>
                        <FormDescription>
                          Aktifkan untuk menampilkan lencana LIVE di header publik.
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={isSubmitting}
                          aria-label="Sakelar Sedang Live"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Judul Siaran (Opsional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Contoh: Kajian Subuh: Menjaga Hati di Tengah Kesibukan"
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>Maksimal 100 karakter.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="youtubeUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        URL YouTube Live {isLiveWatch ? "(Wajib)" : "(Opsional)"}
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="url"
                          placeholder="https://www.youtube.com/live/..."
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Wajib diisi dengan URL YouTube yang valid saat saklar aktif.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    "Simpan Pengaturan Live"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Pratinjau Lencana Header</CardTitle>
            <CardDescription>
              Tampilan lencana yang dilihat pengunjung di bagian atas halaman publik.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLiveWatch ? (
              <div className="space-y-3 rounded-lg border bg-secondary/40 p-4">
                <span className="inline-flex min-h-9 items-center gap-1.5 rounded-md bg-destructive px-2.5 py-1 text-xs font-bold tracking-wide text-destructive-foreground">
                  <span className="h-2 w-2 rounded-full bg-destructive-foreground motion-safe:animate-pulse" />
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LIVE</span>
                </span>
                <p className="text-sm text-foreground">
                  {titleWatch?.trim() || "Siaran langsung kajian sedang berlangsung"}
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                Saat status mati, lencana LIVE tidak tampil di header situs publik.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
