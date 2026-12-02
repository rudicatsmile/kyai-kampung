import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SocialIcon } from "@/components/site/social-icon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPublicSiteContact, getPublicSocialLinks } from "@/lib/queries";
import { truncateSeo } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getPublicSiteContact();
  return {
    title: "Kontak Resmi",
    description: truncateSeo(
      `Alamat sekretariat, WhatsApp resmi, email ${contact.email}, dan akun media sosial Kyai Kampung.`,
      160
    ),
  };
}

export default async function KontakPage() {
  const [t, tFooter, contact, socialLinks] = await Promise.all([
    getTranslations("contact"),
    getTranslations("footer"),
    getPublicSiteContact(),
    getPublicSocialLinks(),
  ]);

  return (
    <div className="container py-10 md:py-14">
      <header className="mb-10 max-w-reading space-y-3">
        <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
          {t("title")}
        </h1>
        <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>{contact.secretariatName}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t("addressLabel")}
                </p>
                <p className="text-foreground">
                  {contact.address}, {contact.city}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {t("whatsappLabel")}
                </p>
                <p className="font-medium text-foreground">
                  {contact.whatsappDisplay}
                </p>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>{t("whatsappAction")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t("emailLabel")}
                </p>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center font-medium text-primary hover:underline"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {t("hoursLabel")}
                </p>
                <p className="text-foreground">
                  {contact.serviceHours}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>{t("socialLabel")}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2">
              {socialLinks.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  {tFooter("socialEmpty")}
                </p>
              ) : (
                socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={tFooter("visitSocial", { name: social.name })}
                    className="flex min-h-11 items-center justify-between rounded-md border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-secondary/60"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <SocialIcon name={social.icon} className="h-4 w-4 text-primary" />
                      <span>{social.name}</span>
                    </span>
                    <span className="text-muted-foreground">{social.handle}</span>
                  </a>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="bg-brand-50/75 dark:bg-brand-900/35">
            <CardHeader>
              <CardTitle>{t("invitationCardTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-foreground/85">
                {t("invitationCardDesc")}
              </p>
              <Button asChild className="w-full sm:w-auto">
                <Link href="/undang">
                  <span>{t("invitationCardButton")}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
