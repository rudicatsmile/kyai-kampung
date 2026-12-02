import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";

export default async function PublicNotFound() {
  const t = await getTranslations("common");

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-lg space-y-4 rounded-xl border bg-card p-8 text-center shadow-card">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="font-serif text-heading-2 font-bold text-foreground">
          {t("notFoundTitle")}
        </h1>
        <p className="text-muted-foreground">{t("notFoundDescription")}</p>
        <div className="pt-2">
          <Button asChild>
            <Link href="/">{t("backHomeButton")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
