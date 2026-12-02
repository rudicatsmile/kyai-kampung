export type PublicTrackingEvent = "invitation_submit" | "newsletter_subscribe";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function getValidatedGaId(
  rawId: string | undefined = process.env.NEXT_PUBLIC_GA_ID
): string | null {
  const trimmed = rawId?.trim();
  if (!trimmed) return null;
  if (!/^(G-[A-Z0-9]+|(UA|AW|DC)-[A-Z0-9-]+)$/i.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function getValidatedMetaPixelId(
  rawId: string | undefined = process.env.NEXT_PUBLIC_META_PIXEL_ID
): string | null {
  const trimmed = rawId?.trim();
  if (!trimmed) return null;
  if (!/^\d{5,25}$/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export function trackPublicEvent(eventName: PublicTrackingEvent) {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName);
    }
    if (typeof window.fbq === "function") {
      window.fbq("trackCustom", eventName);
    }
  } catch {
    // Never let analytics failures block form UX
  }
}
