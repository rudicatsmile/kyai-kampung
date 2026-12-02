"use client";

import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function LocaleToggle() {
  const locale = useLocale();
  const t = useTranslations("nav");
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  function switchLocale(nextLocale: "id" | "en") {
    if (nextLocale === locale) return;
    document.cookie = `locale=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className="inline-flex items-center rounded-md border border-input bg-card p-0.5"
    >
      <button
        type="button"
        onClick={() => switchLocale("id")}
        disabled={isPending}
        aria-pressed={locale === "id"}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          locale === "id"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {t("languageId")}
      </button>
      <button
        type="button"
        onClick={() => switchLocale("en")}
        disabled={isPending}
        aria-pressed={locale === "en"}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm px-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        {t("languageEn")}
      </button>
    </div>
  );
}
