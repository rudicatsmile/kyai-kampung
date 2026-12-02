import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

interface PaginationNavProps {
  basePath: string;
  page: number;
  totalPages: number;
  paramName?: string;
  searchParams?: Record<string, string | undefined>;
}

export async function PaginationNav({
  basePath,
  page,
  totalPages,
  paramName = "halaman",
  searchParams = {},
}: PaginationNavProps) {
  if (totalPages <= 1) return null;

  const t = await getTranslations("common");

  function buildHref(targetPage: number) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(searchParams)) {
      if (value && key !== paramName) {
        query.set(key, value);
      }
    }
    if (targetPage > 1) {
      query.set(paramName, String(targetPage));
    }
    const qs = query.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav
      aria-label="Navigasi halaman"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
    >
      <p className="text-sm text-muted-foreground">
        {t("pageOf", { page, totalPages })}
      </p>

      <div className="flex items-center gap-2">
        {hasPrev ? (
          <Link
            href={buildHref(page - 1)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t("previous")}</span>
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex min-h-11 cursor-not-allowed items-center gap-1.5 rounded-md border border-input bg-muted px-4 text-sm font-medium text-muted-foreground opacity-60"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t("previous")}</span>
          </span>
        )}

        <div className="hidden items-center gap-1 sm:flex">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (pageNum) => (
              <Link
                key={pageNum}
                href={buildHref(pageNum)}
                aria-current={pageNum === page ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors",
                  pageNum === page
                    ? "bg-primary text-primary-foreground"
                    : "border border-input bg-card text-foreground hover:bg-secondary"
                )}
              >
                {pageNum}
              </Link>
            )
          )}
        </div>

        {hasNext ? (
          <Link
            href={buildHref(page + 1)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-input bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <span>{t("next")}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex min-h-11 cursor-not-allowed items-center gap-1.5 rounded-md border border-input bg-muted px-4 text-sm font-medium text-muted-foreground opacity-60"
          >
            <span>{t("next")}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
