// Client-side helpers for Google Ads conversion and GA4 event tracking.
// Safe to call even when Google tags are not configured (it simply does nothing).

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

// Fires a Google Ads conversion when NEXT_PUBLIC_GOOGLE_ADS_ID and
// NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL are both set.
export function trackAdsConversion(value?: number) {
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (!adsId || !label) return;
  window.gtag("event", "conversion", {
    send_to: `${adsId}/${label}`,
    value: value ?? 0,
    currency: "INR",
  });
}
