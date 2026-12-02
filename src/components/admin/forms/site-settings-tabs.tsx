"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { SiteContactTab } from "@/components/admin/forms/site-contact-tab";
import { SocialLinksTab } from "@/components/admin/forms/social-links-tab";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { PublicSiteContact, PublicSocialLink } from "@/lib/queries";

export function SiteSettingsTabs({
  initialContact,
  initialSocialLinks,
}: {
  initialContact: PublicSiteContact;
  initialSocialLinks: PublicSocialLink[];
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-heading-2 font-bold">Footer & Kontak</h1>
          <p className="text-sm text-muted-foreground">
            Kelola media sosial resmi dan informasi sekretariat untuk footer, halaman /kontak, dan Beranda.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/kontak" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Lihat Halaman Kontak</span>
          </Link>
        </Button>
      </div>

      <Tabs defaultValue="social" className="space-y-4">
        <div className="overflow-x-auto pb-1">
          <TabsList className="h-auto flex-wrap justify-start gap-1">
            <TabsTrigger value="social">1. Media Sosial Resmi</TabsTrigger>
            <TabsTrigger value="contact">2. Sekretariat</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="social">
          <SocialLinksTab initialLinks={initialSocialLinks} />
        </TabsContent>

        <TabsContent value="contact">
          <SiteContactTab initialContact={initialContact} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
