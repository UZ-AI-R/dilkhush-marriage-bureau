import Script from "next/script";

// Loads Google Analytics 4 and/or Google Ads (gtag.js) when the IDs are configured.
// Set NEXT_PUBLIC_GA_MEASUREMENT_ID (G-XXXXXXX) and/or NEXT_PUBLIC_GOOGLE_ADS_ID (AW-XXXXXXXXX).
export function GoogleTags() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  const primaryId = gaId || adsId;

  if (!primaryId) return null;

  const configLines = [
    gaId ? `gtag('config', '${gaId}');` : "",
    adsId ? `gtag('config', '${adsId}');` : "",
  ].join("\n");

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`} strategy="afterInteractive" />
      <Script id="google-tags-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${configLines}`}
      </Script>
    </>
  );
}
