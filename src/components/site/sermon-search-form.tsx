"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SermonSearchFormProps {
  initialQuery: string;
  activeTema?: string;
}

export function SermonSearchForm({
  initialQuery,
  activeTema,
}: SermonSearchFormProps) {
  const router = useRouter();
  const t = useTranslations("sermons");
  const tCommon = useTranslations("common");
  const [value, setValue] = React.useState(initialQuery);
  const [tooShort, setTooShort] = React.useState(false);

  React.useEffect(() => {
    setValue(initialQuery);
  }, [initialQuery]);

  function navigateWithQuery(nextQuery: string) {
    const params = new URLSearchParams();
    if (activeTema) {
      params.set("tema", activeTema);
    }
    if (nextQuery) {
      params.set("q", nextQuery);
    }
    const qs = params.toString();
    router.push(qs ? `/ceramah?${qs}` : "/ceramah");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (trimmed.length === 1) {
      setTooShort(true);
      return;
    }
    setTooShort(false);
    navigateWithQuery(trimmed);
  }

  function handleClear() {
    setValue("");
    setTooShort(false);
    navigateWithQuery("");
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="space-y-2">
      <label htmlFor="sermon-search-input" className="sr-only">
        {t("searchLabel")}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="sermon-search-input"
            type="search"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (e.target.value.trim().length !== 1) {
                setTooShort(false);
              }
            }}
            placeholder={t("searchPlaceholder")}
            className="pl-10 pr-10"
          />
          {value ? (
            <button
              type="button"
              onClick={handleClear}
              aria-label={tCommon("resetFilter")}
              className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <Button type="submit" className="sm:w-auto">
          {t("searchButton")}
        </Button>
      </div>
      {tooShort ? (
        <p role="alert" aria-live="polite" className="text-sm text-destructive">
          {t("searchMinHint")}
        </p>
      ) : null}
    </form>
  );
}
