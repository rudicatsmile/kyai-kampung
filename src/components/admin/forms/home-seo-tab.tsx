"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { saveHomeSeoAction } from "@/lib/actions/admin-home-settings";
import type { PublicHomeSettings } from "@/lib/queries";
import { homeSeoSchema, type HomeSeoInput } from "@/lib/validations/home-settings";

export function HomeSeoTab({
  initialSettings,
}: {
  initialSettings: PublicHomeSettings;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<HomeSeoInput>({
    resolver: zodResolver(homeSeoSchema),
    defaultValues: {
      seoTitle: initialSettings.seoTitle,
      seoDescription: initialSettings.seoDescription,
    },
  });

  const seoTitleWatch = form.watch("seoTitle");
  const seoDescWatch = form.watch("seoDescription");
  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: HomeSeoInput) {
    const result = await saveHomeSeoAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan metadata SEO",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Metadata SEO beranda disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Metadata SEO Beranda</CardTitle>
        <CardDescription>
          Mengatur judul tab browser, cuplikan deskripsi di mesin pencari, serta pratinjau tautan OpenGraph untuk halaman /.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            <FormField
              control={form.control}
              name="seoTitle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Judul SEO Beranda</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Kyai Kampung | Pusat Informasi Resmi Dakwah"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Panjang saat ini {seoTitleWatch.length} karakter (disarankan maksimal 60 karakter).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="seoDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Deskripsi SEO Beranda</FormLabel>
                  <FormControl>
                    <Textarea rows={3} disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormDescription>
                    Panjang saat ini {seoDescWatch.length} karakter (disarankan maksimal 160 karakter).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan Metadata SEO</span>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
