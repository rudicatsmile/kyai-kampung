"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { HomeHeroTab } from "@/components/admin/forms/home-hero-tab";
import { HomeSectionsTab } from "@/components/admin/forms/home-sections-tab";
import { HomeSeoTab } from "@/components/admin/forms/home-seo-tab";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { AdminSermonOption, PublicHomeSettings } from "@/lib/queries";

export function HomeSettingsTabs({
  initialSettings,
  sermonOptions,
}: {
  initialSettings: PublicHomeSettings;
  sermonOptions: AdminSermonOption[];
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">
            Pengaturan Halaman Beranda
          </h1>
          <p className="text-sm text-muted-foreground">
            Kelola tampilan Hero, bagian highlight konten, Ceramah Unggulan, dan SEO halaman depan.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Beranda</span>
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="hero" className="space-y-4">
        <div className="overflow-x-auto pb-1">
          <TabsList className="h-auto flex-wrap justify-start gap-1">
            <TabsTrigger value="hero">1. Hero Beranda</TabsTrigger>
            <TabsTrigger value="sections">2. Bagian Konten</TabsTrigger>
            <TabsTrigger value="seo">3. SEO Beranda</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="hero">
          <HomeHeroTab initialSettings={initialSettings} />
        </TabsContent>

        <TabsContent value="sections">
          <HomeSectionsTab
            initialSettings={initialSettings}
            sermonOptions={sermonOptions}
          />
        </TabsContent>

        <TabsContent value="seo">
          <HomeSeoTab initialSettings={initialSettings} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
