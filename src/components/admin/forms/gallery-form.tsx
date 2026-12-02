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
import { saveGalleryAction } from "@/lib/actions/admin-content";
import type { PublicGalleryItem } from "@/lib/queries";
import { extractYouTubeId } from "@/lib/utils";
import { gallerySchema, type GalleryInput } from "@/lib/validations/admin";

export function GalleryForm({ initialData }: { initialData?: PublicGalleryItem }) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<GalleryInput>({
    resolver: zodResolver(gallerySchema),
    defaultValues: {
      type: initialData?.type ?? "PHOTO",
      title: initialData?.title ?? "",
      caption: initialData?.caption ?? "",
      imagePath: initialData?.imagePath ?? "",
      youtubeUrl: initialData?.youtubeId
        ? `https://www.youtube.com/watch?v=${initialData.youtubeId}`
        : "",
    },
  });

  const itemType = form.watch("type");
  const youtubeUrlWatch = form.watch("youtubeUrl");
  const extractedYoutubeId = youtubeUrlWatch
    ? extractYouTubeId(youtubeUrlWatch)
    : null;
  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: GalleryInput) {
    const result = await saveGalleryAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan galeri",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Item galeri diperbarui" : "Item galeri ditambahkan",
    });
    router.push("/admin/galeri");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/galeri">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Item Galeri" : "Tambah Item Galeri"}
        </h1>
      </div>

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipe Galeri</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isSubmitting}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="PHOTO">Foto Kegiatan</SelectItem>
                        <SelectItem value="VIDEO">Video YouTube</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul (Dipakai sebagai Teks Alternatif)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Suasana Kajian Subuh di Masjid Al-Hidayah"
                        disabled={isSubmitting}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>Wajib 3 sampai 120 karakter.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {itemType === "PHOTO" ? (
                <FormField
                  control={form.control}
                  name="imagePath"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Unggah Foto (JPG/PNG/WebP, maks 3 MB)</FormLabel>
                      <FormControl>
                        <FileUploadField
                          kind="image"
                          label="Pilih foto galeri"
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          helpText="Foto wajib diisi untuk tipe Foto Kegiatan."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ) : (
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
                          Wajib diisi untuk tipe Video YouTube.
                        </FormDescription>
                        {extractedYoutubeId ? (
                          <Badge variant="success">ID: {extractedYoutubeId}</Badge>
                        ) : null}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="caption"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keterangan (Opsional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Keterangan singkat kegiatan (maksimal 300 karakter)"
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
                    "Simpan Galeri"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/galeri">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
