"use client";

import type { Control } from "react-hook-form";
import { FileUploadField } from "@/components/admin/file-upload-field";
import { Badge } from "@/components/ui/badge";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  resolveHeroYoutubeId,
  type HomeHeroInput,
} from "@/lib/validations/home-settings";

interface HomeHeroMediaFieldsProps {
  control: Control<HomeHeroInput>;
  heroType: "VIDEO" | "PHOTO";
  youtubeInput?: string;
  disabled: boolean;
}

export function HomeHeroMediaFields({
  control,
  heroType,
  youtubeInput,
  disabled,
}: HomeHeroMediaFieldsProps) {
  const detectedYoutubeId = resolveHeroYoutubeId(youtubeInput);

  return (
    <div className="space-y-5">
      {heroType === "VIDEO" ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={control}
            name="heroYoutubeInput"
            render={({ field }) => (
              <FormItem>
                <FormLabel>URL atau ID Video YouTube</FormLabel>
                <FormControl>
                  <Input
                    placeholder="https://www.youtube.com/watch?v=..."
                    disabled={disabled}
                    {...field}
                  />
                </FormControl>
                <div className="flex flex-wrap items-center gap-2">
                  <FormDescription>
                    Tempel link YouTube atau 11 karakter ID video.
                  </FormDescription>
                  {detectedYoutubeId ? (
                    <Badge variant="success">ID: {detectedYoutubeId}</Badge>
                  ) : null}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="heroVideoTitle"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Judul Pemutar Video</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Pengenalan Dakwah Kyai Kampung"
                    disabled={disabled}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      ) : null}

      <FormField
        control={control}
        name="heroPosterPath"
        render={({ field }) => (
          <FormItem>
            <FormControl>
              <FileUploadField
                kind="image"
                label={
                  heroType === "PHOTO"
                    ? "Foto Utama Hero (Wajib untuk Mode Foto)"
                    : "Gambar Poster Video & Sampul SEO"
                }
                value={field.value ?? ""}
                onChange={field.onChange}
                helpText="Format JPG, PNG, atau WebP maksimal 3 MB. Dipakai juga sebagai gambar OpenGraph beranda."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="heroPosterAlt"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Teks Alternatif Gambar Hero</FormLabel>
            <FormControl>
              <Input
                placeholder="Suasana kajian hangat di serambi masjid"
                disabled={disabled}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
