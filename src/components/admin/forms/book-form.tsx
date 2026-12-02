"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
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
import { saveBookAction } from "@/lib/actions/admin-content";
import type { PublicBook } from "@/lib/queries";
import {
  bookSchema,
  currentYear,
  type BookInput,
} from "@/lib/validations/admin";

export function BookForm({ initialData }: { initialData?: PublicBook }) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<BookInput>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      year: initialData?.year ?? "",
      description: initialData?.description ?? "",
      coverPath: initialData?.coverPath ?? "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: BookInput) {
    const result = await saveBookAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan karya / buku",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Karya / buku diperbarui" : "Karya / buku ditambahkan",
    });
    router.push("/admin/buku");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/buku">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Karya dan Buku" : "Tambah Karya dan Buku"}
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
                    <FormLabel>Judul Karya / Buku</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Ngaji di Serambi"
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
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tahun Terbit (Opsional)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        min={1950}
                        max={currentYear}
                        placeholder="Contoh: 2022"
                        disabled={isSubmitting}
                        value={field.value ?? ""}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                    </FormControl>
                    <FormDescription>
                      Rentang tahun 1950 sampai {currentYear}.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Deskripsi Karya</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        placeholder="Ringkasan isi buku (10 sampai 1000 karakter)"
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
                name="coverPath"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sampul Buku (Opsional, JPG/PNG/WebP maks 3 MB)</FormLabel>
                    <FormControl>
                      <FileUploadField
                        kind="image"
                        label="Pilih gambar sampul buku"
                        value={field.value ?? ""}
                        onChange={field.onChange}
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
                    "Simpan Karya"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/buku">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
