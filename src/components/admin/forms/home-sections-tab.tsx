"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  HomeSectionCard,
  type HomeSectionCardConfig,
} from "@/components/admin/forms/home-section-card";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { saveHomeSectionsAction } from "@/lib/actions/admin-home-settings";
import type { AdminSermonOption, PublicHomeSettings } from "@/lib/queries";
import {
  homeSectionsSchema,
  type HomeSectionsInput,
} from "@/lib/validations/home-settings";

const HOME_SECTION_CONFIGS: ReadonlyArray<HomeSectionCardConfig> = [
  {
    label: "1. Bagian Ceramah Terbaru",
    showKey: "showSermons",
    titleKey: "sermonsTitle",
    subtitleKey: "sermonsSubtitle",
  },
  {
    label: "2. Bagian Jadwal Terdekat",
    showKey: "showEvents",
    titleKey: "eventsTitle",
    subtitleKey: "eventsSubtitle",
  },
  {
    label: "3. Bagian Artikel Dakwah Terbaru",
    showKey: "showArticles",
    titleKey: "articlesTitle",
    subtitleKey: "articlesSubtitle",
  },
  {
    label: "4. Bagian Testimoni / Kata Jamaah",
    showKey: "showTestimonials",
    titleKey: "testimonialsTitle",
    subtitleKey: "testimonialsSubtitle",
  },
  {
    label: "5. Bagian Ikuti Media Sosial",
    showKey: "showSocial",
    titleKey: "socialTitle",
    subtitleKey: "socialSubtitle",
  },
];

export function HomeSectionsTab({
  initialSettings,
  sermonOptions,
}: {
  initialSettings: PublicHomeSettings;
  sermonOptions: AdminSermonOption[];
}) {
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<HomeSectionsInput>({
    resolver: zodResolver(homeSectionsSchema),
    defaultValues: {
      featuredSermonId: initialSettings.featuredSermonId,
      showSermons: initialSettings.showSermons,
      sermonsTitle: initialSettings.sermonsTitle,
      sermonsSubtitle: initialSettings.sermonsSubtitle,
      showEvents: initialSettings.showEvents,
      eventsTitle: initialSettings.eventsTitle,
      eventsSubtitle: initialSettings.eventsSubtitle,
      showArticles: initialSettings.showArticles,
      articlesTitle: initialSettings.articlesTitle,
      articlesSubtitle: initialSettings.articlesSubtitle,
      showTestimonials: initialSettings.showTestimonials,
      testimonialsTitle: initialSettings.testimonialsTitle,
      testimonialsSubtitle: initialSettings.testimonialsSubtitle,
      showSocial: initialSettings.showSocial,
      socialTitle: initialSettings.socialTitle,
      socialSubtitle: initialSettings.socialSubtitle,
    },
  });

  const isSubmitting = form.formState.isSubmitting;

  async function onSubmit(values: HomeSectionsInput) {
    const result = await saveHomeSectionsAction(values);
    if (!result.ok) {
      toast({
        variant: "destructive",
        title: "Gagal menyimpan pengaturan bagian konten",
        description: result.error,
      });
      return;
    }

    toast({
      variant: "success",
      title: "Pengaturan bagian konten beranda disimpan",
    });
    router.refresh();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bagian Highlight & Ceramah Unggulan</CardTitle>
        <CardDescription>
          Atur tampil atau sembunyinya tiap bagian di Beranda, ubah judul serta subjudul pengantarnya, dan pilih ceramah utama bila diperlukan.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <div className="rounded-lg border bg-secondary/20 p-4">
              <FormField
                control={form.control}
                name="featuredSermonId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ceramah Unggulan (Kartu Besar Slot 1)</FormLabel>
                    <Select
                      value={field.value === null ? "auto" : String(field.value)}
                      onValueChange={(value) =>
                        field.onChange(value === "auto" ? null : Number(value))
                      }
                      disabled={isSubmitting}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih ceramah unggulan" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="auto">
                          Otomatis (tampilkan ceramah terbaru)
                        </SelectItem>
                        {sermonOptions.map((item) => (
                          <SelectItem key={item.id} value={String(item.id)}>
                            {item.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Dua kartu pendamping tetap terisi otomatis oleh ceramah terbaru lainnya.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="space-y-4">
              {HOME_SECTION_CONFIGS.map((section) => (
                <HomeSectionCard
                  key={section.showKey}
                  control={form.control}
                  config={section}
                  disabled={isSubmitting}
                />
              ))}
            </div>

            <div className="flex justify-end border-t pt-4">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <span>Simpan Bagian Konten</span>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
