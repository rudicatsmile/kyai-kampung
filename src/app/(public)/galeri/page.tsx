import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  PhotoGalleryGrid,
  VideoGalleryGrid,
} from "@/components/site/gallery-grids";
import { PaginationNav } from "@/components/site/pagination-nav";
import { getGallerySections } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";
import { parsePageParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description: truncateSeo(
    "Dokumentasi foto dan video pengajian serta kegiatan dakwah Kyai Kampung bersama jamaah.",
    160
  ),
};

interface GalleryPageProps {
  searchParams: Promise<{ halaman?: string; halamanVideo?: string }>;
}

export default async function GaleriPage({ searchParams }: GalleryPageProps) {
  const params = await searchParams;
  const photoPage = parsePageParam(params.halaman);
  const videoPage = parsePageParam(params.halamanVideo);

  const t = await getTranslations("gallery");
  const { photos, videos } = await getGallerySections(photoPage, videoPage);

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      <section aria-labelledby="foto-heading" className="mb-14">
        <h2
          id="foto-heading"
          className="mb-6 font-serif text-heading-2 font-bold"
        >
          {t("photosTitle")}
        </h2>
        <PhotoGalleryGrid items={photos.items} />
        <PaginationNav
          basePath="/galeri"
          page={photos.page}
          totalPages={photos.totalPages}
          paramName="halaman"
          searchParams={{ halamanVideo: params.halamanVideo }}
        />
      </section>

      <section aria-labelledby="video-heading" className="border-t pt-12">
        <h2
          id="video-heading"
          className="mb-6 font-serif text-heading-2 font-bold"
        >
          {t("videosTitle")}
        </h2>
        <VideoGalleryGrid items={videos.items} />
        <PaginationNav
          basePath="/galeri"
          page={videos.page}
          totalPages={videos.totalPages}
          paramName="halamanVideo"
          searchParams={{ halaman: params.halaman }}
        />
      </section>
    </div>
  );
}
