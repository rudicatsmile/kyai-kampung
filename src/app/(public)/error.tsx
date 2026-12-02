"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common");

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-lg space-y-4 rounded-xl border bg-card p-8 text-center shadow-card">
        <h1 className="font-serif text-heading-2 font-bold text-foreground">
          {t("errorTitle")}
        </h1>
        <p className="text-muted-foreground">{t("errorDescription")}</p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Button type="button" onClick={reset}>
            {t("reloadButton")}
          </Button>
          <Button asChild variant="outline">
            <Link href="/">{t("backHomeButton")}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
