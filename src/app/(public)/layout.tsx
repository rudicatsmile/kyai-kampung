import * as React from "react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ServiceWorkerRegister } from "@/components/site/sw-register";
import { TrackingScripts } from "@/components/site/tracking-scripts";
import {
  getPublicLiveStatus,
  getPublicSiteBranding,
  hasPublishedBooks,
} from "@/lib/queries";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [liveStatus, showBooksLink, branding] = await Promise.all([
    getPublicLiveStatus(),
    hasPublishedBooks(),
    getPublicSiteBranding(),
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <TrackingScripts />
      <ServiceWorkerRegister />
      <SiteHeader
        liveStatus={liveStatus}
        showBooksLink={showBooksLink}
        branding={branding}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
