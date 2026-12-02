import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/config/site";
import { getPublicSiteBranding } from "@/lib/queries";
import { getFaviconMimeType } from "@/lib/validations/site-branding";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

export async function generateMetadata(): Promise<Metadata> {
  const branding = await getPublicSiteBranding();
  const customFavicon = branding.faviconPath;
  const customMime = customFavicon ? getFaviconMimeType(customFavicon) : null;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: `${siteConfig.name} | Pusat Informasi Resmi Dakwah`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    icons:
      customFavicon && customMime
        ? {
            icon: [{ url: customFavicon, type: customMime }],
            shortcut: [{ url: customFavicon, type: customMime }],
            apple: [{ url: customFavicon, type: customMime }],
          }
        : {
            icon: [
              { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
              { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
            ],
            apple: [
              { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
            ],
          },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
