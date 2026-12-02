import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { InvitationForm } from "@/components/site/invitation-form";
import { truncateSeo } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Undang Kyai Kampung",
  description: truncateSeo(
    "Kirim permintaan resmi undangan ceramah untuk masjid, mushola, atau majelis taklim bersama Kyai Kampung.",
    160
  ),
};

export default async function UndangPage() {
  const t = await getTranslations("invitation");

  return (
    <div className="container py-10 md:py-14">
      <div className="mx-auto max-w-2xl space-y-8">
        <header className="space-y-3">
          <h1 className="font-serif text-heading-1-mobile font-bold md:text-heading-1">
            {t("title")}
          </h1>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </header>

        <InvitationForm />
      </div>
    </div>
  );
}
