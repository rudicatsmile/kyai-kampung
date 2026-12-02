import type { MetadataRoute } from "next";
import { getPublicSiteBranding } from "@/lib/queries";
import {
  getFaviconMimeType,
  isRasterManifestIcon,
} from "@/lib/validations/site-branding";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const branding = await getPublicSiteBranding();
  const customIcon = isRasterManifestIcon(branding.faviconPath)
    ? [
        {
          src: branding.faviconPath!,
          sizes: "any",
          type: getFaviconMimeType(branding.faviconPath!),
        },
      ]
    : [];

  return {
    name: "Kyai Kampung",
    short_name: "Kyai Kampung",
    description:
      "Website resmi profil, jadwal ceramah, koleksi kajian, dan tulisan dakwah Kyai Kampung.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#276850",
    lang: "id",
    icons: [
      ...customIcon,
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
