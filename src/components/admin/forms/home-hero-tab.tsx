"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { HomeHeroMediaFields } from "@/components/admin/forms/home-hero-media-fields";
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
import { saveHomeHeroAction } from "@/lib/actions/admin-home-settings";
import type { PublicHomeSettings } from "@/lib/queries";
import {
  homeHeroSchema,
  type HomeHeroInput,
} from "@/lib/validations/home-settings";

export function HomeHeroTab({
  initialSettings,
}: {
  initialSettings: PublicHomeSettings;
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<HomeHeroInput>({
    resolver: zodResolver(homeHeroSchema),
    defaultValues: {
      heroType: initialSettings.heroType,
      heroGreeting: initialSettings.heroGreeting,
      heroHeading: initialSettings.heroHeading,
      heroTagline: initialSettings.heroTagline,
      heroPosterPath: initialSettings.heroPosterPath ?? "",
      heroPosterAlt: initialSettings.heroPosterAlt,
      heroYoutubeInput: initialSettings.heroYoutubeId ?? "",
      heroVideoTitle: initialSettings.heroVideoTitle,
    },
  });

  const heroTypeWatch = form.watch("heroType");
  const youtubeWatch = form.watch("heroYoutubeInput");
  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: HomeHeroInput) {
    const result = await saveHomeHeroAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan Hero beranda",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Hero beranda disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hero Halaman Beranda</CardTitle>
        <CardDescription>
          Atur teks sambutan, judul utama, serta pilihan tampilan Video YouTube atau Foto utama di bagian paling atas Beranda.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="heroType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mode Media Hero</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isSubmitting}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih mode tampilan" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="VIDEO">Video YouTube + Poster</SelectItem>
                        <SelectItem value="PHOTO">Foto Utama Saja</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="heroHeading"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Judul Utama (H1)</FormLabel>
                    <FormControl>
                      <Input placeholder="Kyai Kampung" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="heroGreeting"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Salam Pembuka</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Assalamualaikum warahmatullahi wabarakatuh"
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
              name="heroTagline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Kalimat Pengantar / Tagline Hero</FormLabel>
                  <FormControl>
                    <Textarea rows={2} disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <HomeHeroMediaFields
              control={form.control}
              heroType={heroTypeWatch}
              youtubeInput={youtubeWatch}
              disabled={isSubmitting}
            />

            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan Hero Beranda</span>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
