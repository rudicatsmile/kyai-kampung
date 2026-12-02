"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { Badge } from "@/components/ui/badge";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveSermonAction } from "@/lib/actions/admin-sermons";
import type { PublicSermon, PublicSermonCategory } from "@/lib/queries";
import { extractYouTubeId } from "@/lib/utils";
import { sermonSchema, type SermonInput } from "@/lib/validations/admin";

export function SermonForm({
  categories,
  initialData,
}: {
  categories: PublicSermonCategory[];
  initialData?: PublicSermon;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const defaultCategory = categories[0]?.id ?? 1;

  const form = useForm<SermonInput>({
    resolver: zodResolver(sermonSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      description: initialData?.description ?? "",
      categoryId: initialData?.categoryId ?? defaultCategory,
      publishedAt: initialData
        ? initialData.publishedAt.slice(0, 10)
        : new Date().toISOString().slice(0, 10),
      youtubeUrl: initialData?.youtubeId
        ? `https://www.youtube.com/watch?v=${initialData.youtubeId}`
        : "",
      audioPath: initialData?.audioPath ?? "",
      materialPath: initialData?.materialPath ?? "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;
  const youtubeUrlWatch = form.watch("youtubeUrl");
  const extractedYoutubeId = youtubeUrlWatch
    ? extractYouTubeId(youtubeUrlWatch)
    : null;

  async function onSubmit(values: SermonInput) {
    const result = await saveSermonAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan ceramah",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Ceramah diperbarui" : "Ceramah ditambahkan",
    });
    router.push("/admin/ceramah");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/ceramah">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Ceramah" : "Tambah Ceramah"}
        </h1>
      </div>

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Ceramah</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Sabar Itu Ada Batasnya? Ini Jawabannya"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="categoryId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kategori / Tema</FormLabel>
                      <Select
                        value={String(field.value)}
                        onValueChange={(val) => field.onChange(Number(val))}
                        disabled={isSubmitting}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih kategori" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category.id} value={String(category.id)}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="publishedAt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tanggal Terbit</FormLabel>
                      <FormControl>
                        <Input type="date" disabled={isSubmitting} {...field} />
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
                    <FormLabel>Deskripsi Ceramah</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Ringkasan pokok bahasan ceramah (10 sampai 2000 karakter)"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4 rounded-lg border bg-secondary/25 p-4">
                <p className="text-sm font-medium text-foreground">
                  Media Ceramah (minimal isi URL YouTube atau unggah audio)
                </p>

                <FormField
                  control={form.control}
                  name="youtubeUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL Video YouTube</FormLabel>
                      <FormControl>
                        <Input
                          type="url"
                          placeholder="https://www.youtube.com/watch?v=..."
                          disabled={isSubmitting}
                          {...field}
                        />
                      </FormControl>
                      <div className="flex flex-wrap items-center gap-2">
                        <FormDescription>
                          Mendukung tautan watch, youtu.be, atau live.
                        </FormDescription>
                        {extractedYoutubeId ? (
                          <Badge variant="success">ID: {extractedYoutubeId}</Badge>
                        ) : null}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="audioPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Berkas Audio (MP3 atau M4A, maks 50 MB)</FormLabel>
                      <FormControl>
                        <FileUploadField
                          kind="audio"
                          label="Unggah berkas audio ceramah"
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          helpText="Format MP3 atau M4A dengan ukuran maksimal 50 MB."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="materialPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Materi PDF Kajian (Opsional, maks 10 MB)</FormLabel>
                    <FormControl>
                      <FileUploadField
                        kind="pdf"
                        label="Unggah materi PDF kajian"
                        value={field.value ?? ""}
                        onChange={field.onChange}
                        helpText="Tombol Unduh Materi PDF hanya tampil di halaman ceramah bila berkas diisi."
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
                    "Simpan Ceramah"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/ceramah">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
