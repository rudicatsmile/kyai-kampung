import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface SiteLogoProps {
  logoPath?: string | null;
  logoAlt?: string;
  showBrandText?: boolean;
  size?: "sm" | "md";
  subtitle?: string;
  className?: string;
}

export function SiteLogo({
  logoPath,
  logoAlt,
  showBrandText = true,
  size = "md",
  subtitle,
  className,
}: SiteLogoProps) {
  const shouldShowText = !logoPath || showBrandText;

  return (
    <span className={cn("inline-flex min-w-0 items-center gap-2.5", className)}>
      {logoPath ? (
        <Image
          src={logoPath}
          alt={logoAlt || `Logo ${siteConfig.name}`}
          width={160}
          height={40}
          unoptimized
          className={cn(
            "w-auto shrink-0 rounded-md object-contain",
            size === "sm" ? "h-8 max-w-36" : "h-9 max-w-40"
          )}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-md bg-primary font-serif font-bold text-primary-foreground",
            size === "sm" ? "h-8 w-8 text-sm" : "h-9 w-9 text-base"
          )}
        >
          KK
        </span>
      )}

      {shouldShowText ? (
        <span className="min-w-0">
          <span
            className={cn(
              "block truncate font-serif font-bold tracking-tight text-foreground",
              size === "sm" ? "text-base" : "text-xl"
            )}
          >
            {siteConfig.name}
          </span>
          {subtitle ? (
            <span className="block truncate text-xs font-normal text-muted-foreground">
              {subtitle}
            </span>
          ) : null}
        </span>
      ) : (
        <span className="sr-only">{siteConfig.name}</span>
      )}
    </span>
  );
}
