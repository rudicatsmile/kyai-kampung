import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { SocialIcon } from "@/components/site/social-icon";
import { getPublicSiteContact, getPublicSocialLinks } from "@/lib/queries";

export async function SiteFooter() {
  const [tFooter, contact, socialLinks] = await Promise.all([
    getTranslations("footer"),
    getPublicSiteContact(),
    getPublicSocialLinks(),
  ]);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/45">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <NewsletterForm />
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {tFooter("socialTitle")}
            </h3>
            {socialLinks.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                {tFooter("socialEmpty")}
              </p>
            ) : (
              <ul className="space-y-2">
                {socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={tFooter("visitSocial", { name: social.name })}
                      className="inline-flex min-h-11 items-center gap-2.5 rounded-md px-2 text-sm text-foreground/85 transition-colors hover:bg-secondary hover:text-primary"
                    >
                      <SocialIcon name={social.icon} className="h-4 w-4 text-primary" />
                      <span>{social.name}</span>
                      <span className="text-muted-foreground">({social.handle})</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              {tFooter("contactTitle")}
            </h3>
            <div className="space-y-3 text-sm text-foreground/85">
              <p className="font-medium text-foreground">
                {contact.secretariatName}
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {contact.address}, {contact.city}
                </span>
              </p>
              <p>
                <a
                  href={contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-md transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>WhatsApp: {contact.whatsappDisplay}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-11 items-center gap-2.5 rounded-md transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/80 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {tFooter("copyright")}
          </p>
          <p>
            <Link
              href="/undang"
              className="font-medium text-primary hover:underline"
            >
              {contact.footerTagline}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
