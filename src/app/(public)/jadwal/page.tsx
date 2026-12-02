import type { Metadata } from "next";
import { Calendar, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PaginationNav } from "@/components/site/pagination-nav";
import { getScheduleSections } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";
import { formatDateTimeWib, parsePageParam } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Jadwal Ceramah",
  description: truncateSeo(
    "Jadwal pengajian dan ceramah Kyai Kampung yang akan datang beserta arsip kegiatan sebelumnya.",
    160
  ),
};

interface JadwalPageProps {
  searchParams: Promise<{ halaman?: string }>;
}

export default async function JadwalPage({ searchParams }: JadwalPageProps) {
  const params = await searchParams;
  const archivePage = parsePageParam(params.halaman);
  const t = await getTranslations("schedule");

  const { upcoming, archive } = await getScheduleSections(archivePage);

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* Akan Datang */}
      <section aria-labelledby="upcoming-heading" className="mb-14">
        <h2
          id="upcoming-heading"
          className="mb-6 font-serif text-heading-2 font-bold"
        >
          {t("upcomingTitle")}
        </h2>

        {upcoming.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {t("emptyUpcoming")}
          </div>
        ) : (
          <ul className="divide-y border-y">
            {upcoming.map((event) => (
              <li
                key={event.id}
                className="grid gap-3 py-5 md:grid-cols-12 md:items-start md:gap-6"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-primary md:col-span-4">
                  <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formatDateTimeWib(event.startAt)}</span>
                </div>
                <div className="space-y-1.5 md:col-span-5">
                  <h3 className="font-serif text-heading-3 font-semibold text-foreground">
                    {event.title}
                  </h3>
                  {event.description ? (
                    <p className="text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  ) : null}
                </div>
                <div className="flex items-start gap-2 text-sm text-foreground/85 md:col-span-3 md:justify-end md:text-right">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary md:order-2"
                    aria-hidden="true"
                  />
                  <span>
                    {event.venue}, {event.city}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Arsip */}
      <section aria-labelledby="archive-heading" className="border-t pt-12">
        <h2
          id="archive-heading"
          className="mb-6 font-serif text-heading-2 font-bold"
        >
          {t("archiveTitle")}
        </h2>

        {archive.items.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {t("emptyArchive")}
          </div>
        ) : (
          <>
            <ul className="divide-y border-y">
              {archive.items.map((event) => (
                <li
                  key={event.id}
                  className="grid gap-3 py-5 text-foreground/85 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground md:col-span-4">
                    <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{formatDateTimeWib(event.startAt)}</span>
                  </div>
                  <div className="space-y-1.5 md:col-span-5">
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {event.title}
                    </h3>
                    {event.description ? (
                      <p className="text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground md:col-span-3 md:justify-end md:text-right">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 md:order-2"
                      aria-hidden="true"
                    />
                    <span>
                      {event.venue}, {event.city}
                    </span>
                  </div>
                </li>
              ))}
            </ul>

            <PaginationNav
              basePath="/jadwal"
              page={archive.page}
              totalPages={archive.totalPages}
            />
          </>
        )}
      </section>
    </div>
  );
}
