"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, Globe, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { SiteLogo } from "@/components/site/site-logo";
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
import { saveSiteBrandingAction } from "@/lib/actions/admin-site-branding";
import type { PublicSiteBranding } from "@/lib/queries";
import {
  siteBrandingSchema,
  type SiteBrandingInput,
} from "@/lib/validations/site-branding";

export function SiteBrandingForm({
  initialData,
}: {
  initialData: PublicSiteBranding;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SiteBrandingInput>({
    resolver: zodResolver(siteBrandingSchema),
    defaultValues: {
      logoPath: initialData.logoPath ?? "",
      logoAlt: initialData.logoAlt,
      showBrandText: initialData.showBrandText,
      faviconPath: initialData.faviconPath ?? "",
    },
  });

  const logoWatch = form.watch("logoPath");
  const logoAltWatch = form.watch("logoAlt");
  const showTextWatch = form.watch("showBrandText");
  const faviconWatch = form.watch("faviconPath");
  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: SiteBrandingInput) {
    const result = await saveSiteBrandingAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan identitas situs",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Logo dan favicon disimpan",
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">
            Logo & Favicon Situs
          </h1>
          <p className="text-sm text-muted-foreground">
            Ubah gambar logo di header situs serta ikon favicon di tab browser dan manifest PWA.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Situs Publik</span>
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Pengaturan Logo & Favicon</CardTitle>
            <CardDescription>
              Kosongkan berkas bila ingin kembali memakai lencana monogram KK dan favicon bawaan.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
                <FormField
                  control={form.control}
                  name="logoPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <FileUploadField
                          kind="image"
                          previewVariant="contain"
                          label="Logo Utama Situs"
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          helpText="Format PNG transparan, WebP, atau JPG maksimal 3 MB."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="logoAlt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Teks Alternatif Logo</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Logo Kyai Kampung"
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
                  name="showBrandText"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                      <div className="space-y-0.5 pr-4">
                        <FormLabel className="text-sm font-medium">
                          Tampilkan Nama di Sebelah Logo
                        </FormLabel>
                        <FormDescription>
                          Matikan jika gambar logo Anda bertipe horizontal dan sudah memuat tulisan nama.
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          disabled={isSubmitting}
                          aria-label="Tampilkan nama di sebelah logo"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="faviconPath"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <FileUploadField
                          kind="icon"
                          label="Favicon Tab Browser"
                          value={field.value ?? ""}
                          onChange={field.onChange}
                          helpText="Format ICO, PNG, WebP, atau JPG maksimal 2 MB. Disarankan ikon rasio persegi (1:1)."
                        />
                      </FormControl>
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
                      <span>Simpan Logo & Favicon</span>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Card className="h-fit lg:col-span-5">
          <CardHeader>
            <CardTitle>Pratinjau Tampilan</CardTitle>
            <CardDescription>
              Simulasi tampilan logo pada header situs serta favicon pada tab browser.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Header Situs
              </p>
              <div className="rounded-lg border bg-background p-4">
                <SiteLogo
                  logoPath={logoWatch || null}
                  logoAlt={logoAltWatch}
                  showBrandText={showTextWatch}
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Tab Browser (Favicon)
              </p>
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-t-lg border bg-secondary/40 px-3.5 py-2">
                {faviconWatch ? (
                  <Image
                    src={faviconWatch}
                    alt="Pratinjau favicon browser"
                    width={18}
                    height={18}
                    unoptimized
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                ) : (
                  <Globe className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                )}
                <span className="truncate text-sm font-medium text-foreground">
                  Kyai Kampung | Pusat Informasi Resmi Dakwah
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
