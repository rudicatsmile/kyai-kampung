"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Radio } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { LocaleToggle } from "@/components/site/locale-toggle";
import { SiteLogo } from "@/components/site/site-logo";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import type { PublicLiveStatus, PublicSiteBranding } from "@/lib/queries";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  liveStatus: PublicLiveStatus;
  showBooksLink: boolean;
  branding?: PublicSiteBranding;
}

export function SiteHeader({
  liveStatus,
  showBooksLink,
  branding,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = React.useMemo(() => {
    const items = [
      { href: "/", label: tNav("home") },
      { href: "/profil", label: tNav("profile") },
      { href: "/galeri", label: tNav("gallery") },
      { href: "/jadwal", label: tNav("schedule") },
      { href: "/ceramah", label: tNav("sermons") },
      { href: "/playlist", label: tNav("playlist") },
      { href: "/artikel", label: tNav("articles") },
      ...(showBooksLink ? [{ href: "/karya-buku", label: tNav("books") }] : []),
      { href: "/testimoni", label: tNav("testimonials") },
      { href: "/kontak", label: tNav("contact") },
    ];
    return items;
  }, [showBooksLink, tNav]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const liveAriaLabel = liveStatus.title
    ? `${tNav("liveBadge")}: ${liveStatus.title} (${tCommon("openInNewTab")})`
    : `${tNav("liveBadge")}: ${tNav("liveTitleFallback")} (${tCommon("openInNewTab")})`;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-dialog"
      >
        {tCommon("skipToMain")}
      </a>

      <div className="container flex min-h-16 items-center justify-between gap-3 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-md px-1 text-foreground transition-colors hover:text-primary"
          >
            <SiteLogo
              logoPath={branding?.logoPath}
              logoAlt={branding?.logoAlt}
              showBrandText={branding?.showBrandText ?? true}
              size="md"
            />
          </Link>

          {liveStatus.isLive && liveStatus.youtubeUrl ? (
            <a
              href={liveStatus.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={liveAriaLabel}
              title={liveStatus.title || tNav("liveTitleFallback")}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-md bg-destructive px-2.5 py-1 text-xs font-bold tracking-wide text-destructive-foreground transition-opacity hover:opacity-90"
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-destructive-foreground motion-safe:animate-pulse"
              />
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tNav("liveBadge")}</span>
            </a>
          ) : null}
        </div>

        {/* Desktop utility actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <LocaleToggle />
          <Button asChild size="default" className="ml-1">
            <Link href="/undang">{tNav("inviteCta")}</Link>
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={tNav("openMenu")}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              closeLabel={tNav("closeMenu")}
              className="flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6">
                <SheetHeader>
                  <SheetTitle>{siteConfig.name}</SheetTitle>
                  <SheetDescription>
                    {locale === "en"
                      ? "Main navigation and preferences"
                      : "Navigasi utama dan pengaturan tampilan"}
                  </SheetDescription>
                </SheetHeader>

                <nav aria-label="Menu seluler" className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center rounded-md px-3 text-base font-medium transition-colors",
                        isActive(item.href)
                          ? "bg-accent text-accent-foreground font-semibold"
                          : "text-foreground hover:bg-secondary"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="pt-2">
                  <Button
                    asChild
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Link href="/undang">{tNav("inviteCta")}</Link>
                  </Button>
                </div>
              </div>

              <div className="mt-6 space-y-4 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    {tNav("themeLabel")}
                  </span>
                  <ThemeToggle />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    {tNav("languageLabel")}
                  </span>
                  <LocaleToggle />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop navigation bar */}
      <nav
        aria-label="Navigasi utama"
        className="hidden border-t border-border/60 bg-card/70 lg:block"
      >
        <div className="container flex flex-wrap items-center gap-1 py-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-foreground/85 hover:bg-secondary hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
