"use client";

import type { Control } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import type { HomeSectionsInput } from "@/lib/validations/home-settings";

export interface HomeSectionCardConfig {
  label: string;
  showKey:
    | "showSermons"
    | "showEvents"
    | "showArticles"
    | "showTestimonials"
    | "showSocial";
  titleKey:
    | "sermonsTitle"
    | "eventsTitle"
    | "articlesTitle"
    | "testimonialsTitle"
    | "socialTitle";
  subtitleKey:
    | "sermonsSubtitle"
    | "eventsSubtitle"
    | "articlesSubtitle"
    | "testimonialsSubtitle"
    | "socialSubtitle";
}

interface HomeSectionCardProps {
  control: Control<HomeSectionsInput>;
  config: HomeSectionCardConfig;
  disabled: boolean;
}

export function HomeSectionCard({
  control,
  config,
  disabled,
}: HomeSectionCardProps) {
  return (
    <div className="space-y-4 rounded-lg border bg-background p-4">
      <FormField
        control={control}
        name={config.showKey}
        render={({ field }) => (
          <FormItem className="flex flex-row items-center justify-between gap-4 border-b pb-3">
            <FormLabel className="text-base font-semibold">
              {config.label}
            </FormLabel>
            <FormControl>
              <Switch
                checked={field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
                aria-label={`Tampilkan ${config.label}`}
              />
            </FormControl>
          </FormItem>
        )}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          control={control}
          name={config.titleKey}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Judul Bagian</FormLabel>
              <FormControl>
                <Input disabled={disabled} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name={config.subtitleKey}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subjudul Pengantar</FormLabel>
              <FormControl>
                <Input disabled={disabled} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
