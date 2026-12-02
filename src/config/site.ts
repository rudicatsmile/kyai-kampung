import type { SocialIconName } from "@/lib/validations/site-settings";

export type { SocialIconName };

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIconName;
  handle: string;
  labelId: string;
  labelEn: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  hero: {
    type: "photo" | "video";
    greeting: string;
    heading: string;
    tagline: string;
    posterImage: string;
    posterAlt: string;
    youtubeId: string;
    videoTitle: string;
  };
  contact: {
    secretariatName: string;
    address: string;
    city: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    email: string;
    serviceHours: string;
  };
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  name: "Kyai Kampung",
  shortName: "Kyai Kampung",
  tagline: "Dakwah yang dekat, bahasanya sederhana, pintunya terbuka untuk semua.",
  description:
    "Website resmi profil penceramah Kyai Kampung berisi jadwal ceramah, rekaman kajian, artikel dakwah, galeri kegiatan, dan pengajuan undangan resmi.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  hero: {
    type: "video",
    greeting: "Assalamualaikum warahmatullahi wabarakatuh",
    heading: "Kyai Kampung",
    tagline: "Dakwah yang dekat, bahasanya sederhana, pintunya terbuka untuk semua.",
    posterImage: "/images/hero-serambi.jpg",
    posterAlt: "Suasana kajian hangat di serambi masjid kampung bersama jamaah",
    youtubeId: "dQw4w9WgXcQ",
    videoTitle: "Pengenalan Dakwah Kyai Kampung di Serambi Masjid",
  },
  contact: {
    secretariatName: "Sekretariat Majelis Serambi Kyai Kampung",
    address: "Jl. Masjid Agung No. 14, Kauman, Klaten Tengah",
    city: "Klaten, Jawa Tengah 57411",
    whatsappDisplay: "0812-0000-0000",
    whatsappUrl: "https://wa.me/6281200000000",
    email: "halo@kyaikampung.id",
    serviceHours: "Senin sampai Sabtu, 08.00 - 16.00 WIB",
  },
  socialLinks: [
    {
      name: "Instagram",
      url: "https://instagram.com/kyaikampung.id",
      icon: "instagram",
      handle: "@kyaikampung.id",
      labelId: "Buka Instagram Kyai Kampung",
      labelEn: "Open Kyai Kampung Instagram",
    },
    {
      name: "YouTube",
      url: "https://youtube.com/@kyaikampung",
      icon: "youtube",
      handle: "Kyai Kampung Official",
      labelId: "Buka YouTube Kyai Kampung",
      labelEn: "Open Kyai Kampung YouTube",
    },
    {
      name: "TikTok",
      url: "https://tiktok.com/@kyaikampung.id",
      icon: "tiktok",
      handle: "@kyaikampung.id",
      labelId: "Buka TikTok Kyai Kampung",
      labelEn: "Open Kyai Kampung TikTok",
    },
    {
      name: "Facebook",
      url: "https://facebook.com/kyaikampung.id",
      icon: "facebook",
      handle: "Kyai Kampung",
      labelId: "Buka Facebook Kyai Kampung",
      labelEn: "Open Kyai Kampung Facebook",
    },
  ],
};
