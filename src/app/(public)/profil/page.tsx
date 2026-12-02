import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/site/json-ld";
import { NeutralCoverPlaceholder } from "@/components/site/neutral-cover-placeholder";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getPublicProfile,
  getPublicSiteContact,
  getPublicSocialLinks,
} from "@/lib/queries";
import { buildPersonJsonLd, truncateSeo } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getPublicProfile();
  return {
    title: "Profil Kyai Kampung",
    description: truncateSeo(
      `Mengenal biografi, perjalanan dakwah, pendidikan, visi misi, dan nilai yang dipegang ${profile.fullName} (${profile.nickname}).`,
      160
    ),
  };
}

export default async function ProfilPage() {
  const [t, tCommon, profile, siteContact, socialLinks] = await Promise.all([
    getTranslations("profile"),
    getTranslations("common"),
    getPublicProfile(),
    getPublicSiteContact(),
    getPublicSocialLinks(),
  ]);

  return (
    <div className="container py-10 md:py-14">
      <JsonLd data={buildPersonJsonLd(profile, socialLinks, siteContact.footerTagline)} />
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      {/* 1. Biografi */}
      <section aria-labelledby="biografi-heading" className="mb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border bg-secondary shadow-card">
              {profile.portraitPath ? (
                <Image
                  src={profile.portraitPath}
                  alt={profile.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              ) : (
                <NeutralCoverPlaceholder
                  label={tCommon("neutralPlaceholder")}
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            <h2
              id="biografi-heading"
              className="font-serif text-heading-2 font-bold"
            >
              {t("biographyTitle")}
            </h2>
            <div className="rounded-lg border bg-card p-4 shadow-card">
              <p className="font-serif text-xl font-semibold text-foreground">
                {profile.fullName}
              </p>
              <p className="text-sm font-medium text-primary">
                {profile.nickname}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t("originLabel")}: {profile.origin}
              </p>
            </div>

            <div className="max-w-reading space-y-4 text-foreground/90">
              {profile.biografi.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Perjalanan Dakwah (Linimasa) */}
      <section
        aria-labelledby="perjalanan-heading"
        className="mb-14 border-t pt-12"
      >
        <h2
          id="perjalanan-heading"
          className="mb-8 font-serif text-heading-2 font-bold"
        >
          {t("preachingJourneyTitle")}
        </h2>
        {profile.perjalananDakwah.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {t("emptyJourney")}
          </div>
        ) : (
          <ol className="relative space-y-8 border-l-2 border-brand-200 pl-6 dark:border-brand-800">
            {profile.perjalananDakwah.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary"
                />
                <div className="max-w-reading space-y-1.5">
                  <p className="text-sm font-bold text-primary">{item.year}</p>
                  <h3 className="font-serif text-heading-3 font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.place}
                  </p>
                  <p className="pt-1 text-foreground/85">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* 3. Pendidikan (Linimasa) */}
      <section
        aria-labelledby="pendidikan-heading"
        className="mb-14 border-t pt-12"
      >
        <h2
          id="pendidikan-heading"
          className="mb-8 font-serif text-heading-2 font-bold"
        >
          {t("educationTitle")}
        </h2>
        {profile.pendidikan.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {t("emptyEducation")}
          </div>
        ) : (
          <ol className="relative space-y-8 border-l-2 border-brand-200 pl-6 dark:border-brand-800">
            {profile.pendidikan.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-primary"
                />
                <div className="max-w-reading space-y-1.5">
                  <p className="text-sm font-bold text-primary">{item.year}</p>
                  <h3 className="font-serif text-heading-3 font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-muted-foreground">
                    {item.place}
                  </p>
                  <p className="pt-1 text-foreground/85">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {/* 4. Visi dan Misi */}
      <section
        aria-labelledby="visimisi-heading"
        className="mb-14 border-t pt-12"
      >
        <h2
          id="visimisi-heading"
          className="mb-8 font-serif text-heading-2 font-bold"
        >
          {t("visionMissionTitle")}
        </h2>

        <div className="grid gap-6 lg:grid-cols-12">
          <Card className="bg-brand-50/70 dark:bg-brand-900/35 lg:col-span-5">
            <CardHeader>
              <CardTitle className="text-primary">{t("visionLabel")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-serif text-lg leading-relaxed text-foreground">
                {profile.visiMisi.visi}
              </p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-7">
            <CardHeader>
              <CardTitle>{t("missionLabel")}</CardTitle>
            </CardHeader>
            <CardContent>
              {profile.visiMisi.misi.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {t("emptyMissions")}
                </p>
              ) : (
                <ol className="list-decimal space-y-3 pl-5 text-foreground/90">
                  {profile.visiMisi.misi.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 5. Nilai-Nilai */}
      <section aria-labelledby="nilai-heading" className="border-t pt-12">
        <h2
          id="nilai-heading"
          className="mb-8 font-serif text-heading-2 font-bold"
        >
          {t("valuesTitle")}
        </h2>
        {profile.nilaiNilai.length === 0 ? (
          <div className="rounded-lg border border-dashed bg-card p-8 text-center text-muted-foreground">
            {t("emptyValues")}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {profile.nilaiNilai.map((value, index) => (
              <div
                key={value.id}
                className="rounded-lg border bg-card p-6 shadow-card"
              >
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 font-serif text-heading-3 font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-foreground/85">{value.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
