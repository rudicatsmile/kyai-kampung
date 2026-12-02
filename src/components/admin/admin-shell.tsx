"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  FolderOpen,
  Home,
  Image as ImageIcon,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Mic,
  Palette,
  Radio,
  Share2,
  Tags,
  User,
  Users,
} from "lucide-react";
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
import { adminLogoutAction } from "@/lib/actions/admin-auth";
import type { PublicSiteBranding } from "@/lib/queries";
import { cn } from "@/lib/utils";

const adminModules = [
  { href: "/admin/beranda", label: "Beranda", icon: Home },
  { href: "/admin/jadwal", label: "Jadwal", icon: Calendar },
  { href: "/admin/ceramah", label: "Ceramah", icon: Mic },
  { href: "/admin/kategori-ceramah", label: "Kategori Ceramah", icon: FolderOpen },
  { href: "/admin/artikel", label: "Artikel", icon: FileText },
  { href: "/admin/kategori-artikel", label: "Kategori Artikel", icon: Tags },
  { href: "/admin/galeri", label: "Galeri", icon: ImageIcon },
  { href: "/admin/testimoni", label: "Testimoni", icon: MessageSquareQuote },
  { href: "/admin/buku", label: "Buku", icon: BookOpen },
  { href: "/admin/profil", label: "Profil", icon: User },
  { href: "/admin/kontak", label: "Footer & Kontak", icon: Share2 },
  { href: "/admin/identitas", label: "Logo & Favicon", icon: Palette },
  { href: "/admin/undangan", label: "Undangan", icon: Mail },
  { href: "/admin/subscriber", label: "Subscriber", icon: Users },
  { href: "/admin/live", label: "Live", icon: Radio },
] as const;

export function AdminShell({
  adminName,
  branding,
  children,
}: {
  adminName: string;
  branding?: PublicSiteBranding;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const navContent = (onNavigate?: () => void) => (
    <nav aria-label="Menu pengelola" className="flex flex-col gap-1">
      {adminModules.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-foreground/85 hover:bg-secondary hover:text-foreground"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r bg-card lg:flex lg:flex-col">
        <div className="flex h-16 items-center border-b px-5">
          <SiteLogo
            logoPath={branding?.logoPath}
            logoAlt={branding?.logoAlt}
            showBrandText={branding?.showBrandText ?? true}
            size="sm"
            subtitle="Area Pengelola"
          />
        </div>
        <div className="flex-1 overflow-y-auto p-4">{navContent()}</div>
        <div className="border-t p-4">
          <Button asChild variant="outline" className="w-full justify-start">
            <Link href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Lihat Situs Publik</span>
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-16 flex-wrap items-center justify-between gap-3 border-b bg-card px-4 py-2 sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Buka menu admin"
                  className="lg:hidden"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                closeLabel="Tutup menu admin"
                className="flex flex-col justify-between overflow-y-auto"
              >
                <div className="space-y-4">
                  <SheetHeader>
                    <SheetTitle>Area Pengelola</SheetTitle>
                    <SheetDescription>Kyai Kampung</SheetDescription>
                  </SheetHeader>
                  {navContent(() => setMobileOpen(false))}
                </div>
                <div className="mt-6 border-t pt-4">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Link href="/" target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Situs Publik</span>
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <div>
              <p className="text-xs text-muted-foreground">Masuk sebagai</p>
              <p className="text-sm font-semibold text-foreground">{adminName}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle forceIndonesian />
            <form action={adminLogoutAction}>
              <Button type="submit" variant="outline">
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Keluar</span>
              </Button>
            </form>
          </div>
        </header>

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
