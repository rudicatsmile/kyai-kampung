"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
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
import { saveProfileBiographyAction } from "@/lib/actions/admin-profile";
import type { PublicProfileData } from "@/lib/queries";
import {
  profileBiographySchema,
  type ProfileBiographyInput,
} from "@/lib/validations/profile";

export function ProfileBiographyTab({
  initialData,
}: {
  initialData: PublicProfileData;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<ProfileBiographyInput>({
    resolver: zodResolver(profileBiographySchema),
    defaultValues: {
      fullName: initialData.fullName,
      nickname: initialData.nickname,
      origin: initialData.origin,
      portraitPath: initialData.portraitPath ?? "",
      portraitAlt: initialData.portraitAlt,
      biography: initialData.biographyRaw,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: ProfileBiographyInput) {
    const result = await saveProfileBiographyAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan biografi",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Biografi profil disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Biografi Singkat & Identitas</CardTitle>
        <CardDescription>
          Mengubah nama, julukan, asal, foto potret, dan teks biografi pada halaman /profil serta data terstruktur Person.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Lengkap</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="KH. Ahmad Mudzakir"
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
                name="nickname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Julukan / Sebutan</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Kyai Kampung"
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
              name="origin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Asal Daerah</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Klaten, Jawa Tengah"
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
              name="portraitPath"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Foto Potret (JPG/PNG/WebP maks 3 MB)</FormLabel>
                  <FormControl>
                    <FileUploadField
                      kind="image"
                      label="Unggah foto potret profil"
                      value={field.value ?? ""}
                      onChange={field.onChange}
                      helpText="Kosongkan untuk menampilkan placeholder netral, atau unggah foto baru."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="portraitAlt"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Teks Alternatif Foto (Aksesibilitas)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Potret Kyai Kampung di serambi masjid"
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
              name="biography"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Isi Biografi Singkat</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={10}
                      placeholder="Tulis biografi beliau di sini..."
                      disabled={isSubmitting}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Pisahkan antar paragraf dengan satu baris kosong (tekan Enter dua kali).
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
                "Simpan Biografi"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
