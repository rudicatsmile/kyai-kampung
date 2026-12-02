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
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveTestimonialAction } from "@/lib/actions/admin-content";
import type { PublicTestimonial } from "@/lib/queries";
import {
  testimonialSchema,
  type TestimonialInput,
} from "@/lib/validations/admin";

export function TestimonialForm({
  initialData,
}: {
  initialData?: PublicTestimonial;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<TestimonialInput>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: initialData?.name ?? "",
      origin: initialData?.origin ?? "",
      message: initialData?.message ?? "",
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: TestimonialInput) {
    const result = await saveTestimonialAction(values, initialData?.id);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan testimoni",
        description: result.error,
      });
      return;
    }
    toast({
      variant: "success",
      title: initialData ? "Testimoni diperbarui" : "Testimoni ditambahkan",
    });
    router.push("/admin/testimoni");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link href="/admin/testimoni">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali</span>
          </Link>
        </Button>
        <h1 className="font-serif text-heading-2 font-bold">
          {initialData ? "Ubah Testimoni" : "Tambah Testimoni"}
        </h1>
      </div>

      <Card className="max-w-2xl">
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Jamaah atau Pengurus</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Bu Siti Aminah"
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
                name="origin"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Asal atau Keterangan</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Contoh: Jamaah, Klaten"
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
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Isi Testimoni</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        placeholder="Tuliskan kesan atau pesan jamaah (20 sampai 500 karakter)"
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
                    "Simpan Testimoni"
                  )}
                </Button>
                <Button asChild type="button" variant="outline" disabled={isSubmitting}>
                  <Link href="/admin/testimoni">Batal</Link>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
