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
import { updateSiteContactAction } from "@/lib/actions/admin-site-settings";
import type { PublicSiteContact } from "@/lib/queries";
import {
  siteContactSchema,
  type SiteContactInput,
} from "@/lib/validations/site-settings";

export function SiteContactTab({
  initialContact,
}: {
  initialContact: PublicSiteContact;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<SiteContactInput>({
    resolver: zodResolver(siteContactSchema),
    defaultValues: {
      secretariatName: initialContact.secretariatName,
      address: initialContact.address,
      city: initialContact.city,
      whatsappDisplay: initialContact.whatsappDisplay,
      whatsappUrl: initialContact.whatsappUrl,
      email: initialContact.email,
      serviceHours: initialContact.serviceHours,
      footerTagline: initialContact.footerTagline,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  function renderTextField(
    name: Exclude<keyof SiteContactInput, "address">,
    label: string,
    placeholder: string,
    options?: { type?: "text" | "url" | "email"; description?: string }
  ) {
    return (
      <FormField
        control={form.control}
        name={name}
        render={({ field }) => (
          <FormItem>
            <FormLabel>{label}</FormLabel>
            <FormControl>
              <Input
                type={options?.type ?? "text"}
                placeholder={placeholder}
                disabled={isSubmitting}
                {...field}
              />
            </FormControl>
            {options?.description ? (
              <FormDescription>{options.description}</FormDescription>
            ) : null}
            <FormMessage />
          </FormItem>
        )}
      />
    );
  }

  async function onSubmit(values: SiteContactInput) {
    const result = await updateSiteContactAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan data sekretariat",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Data sekretariat dan tagline disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sekretariat & Tagline Footer</CardTitle>
        <CardDescription>
          Perbarui alamat sekretariat, WhatsApp resmi, email, jam layanan, dan tagline bawah footer.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            {renderTextField(
              "secretariatName",
              "Nama Sekretariat",
              "Sekretariat Majelis Serambi Kyai Kampung"
            )}

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Sekretariat</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={2}
                      placeholder="Jl. Masjid Agung No. 14, Kauman, Klaten Tengah"
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {renderTextField(
                "city",
                "Kota / Provinsi & Kode Pos",
                "Klaten, Jawa Tengah 57411"
              )}
              {renderTextField(
                "serviceHours",
                "Jam Layanan",
                "Senin sampai Sabtu, 08.00 - 16.00 WIB",
                { description: "Ditampilkan pada halaman publik /kontak." }
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {renderTextField(
                "whatsappDisplay",
                "Tampilan Nomor WhatsApp",
                "0812-0000-0000"
              )}
              {renderTextField(
                "whatsappUrl",
                "Tautan WhatsApp (URL)",
                "https://wa.me/6281200000000",
                { type: "url" }
              )}
            </div>

            {renderTextField("email", "Email Resmi", "halo@kyaikampung.id", {
              type: "email",
            })}

            {renderTextField(
              "footerTagline",
              "Tagline Bawah Footer",
              "Dakwah yang dekat, bahasanya sederhana, pintunya terbuka untuk semua.",
              { description: "Ditampilkan di baris bawah footer dan mengarah ke halaman /undang." }
            )}

            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan Sekretariat & Tagline</span>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
