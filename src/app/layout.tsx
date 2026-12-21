import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { site, faqs } from "@/lib/site";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { GoogleTags } from "@/components/google-tags";

const verification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "DILKHUSH Marriage Bureau | Muslim Matrimonial Service in Surat, Gujarat",
    template: "%s | DILKHUSH Marriage Bureau",
  },
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Matrimonial Service",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "DILKHUSH Marriage Bureau | Connecting Hearts, Building Families",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "DILKHUSH Marriage Bureau | Connecting Hearts, Building Families",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  verification: {
    google: verification,
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3b2e",
  width: "device-width",
  initialScale: 1,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: site.shortName,
  description: site.description,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  slogan: site.tagline,
  priceRange: "₹₹",
  image: `${site.url}/icon.svg`,
  logo: `${site.url}/icon.svg`,
  areaServed: [
    { "@type": "City", name: site.city },
    { "@type": "State", name: site.region },
    { "@type": "Country", name: site.country },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: site.phoneE164,
      contactType: "customer service",
      availableLanguage: ["English", "Gujarati", "Hindi", "Urdu"],
      areaServed: "IN",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Matrimonial Services and Fees",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Registration",
        price: "1000",
        priceCurrency: "INR",
        description: "Profile registration fee",
      },
      {
        "@type": "Offer",
        name: "Regular Marriage",
        price: "15000",
        priceCurrency: "INR",
        description: "Matchmaking for first-time marriage",
      },
      {
        "@type": "Offer",
        name: "Divorce Marriage",
        price: "20000",
        priceCurrency: "INR",
        description: "Matchmaking for re-marriage after divorce",
      },
      {
        "@type": "Offer",
        name: "Foreign Marriage",
        priceCurrency: "INR",
        description: "Foreign marriage offers, custom quote",
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  inLanguage: "en-IN",
  publisher: { "@id": `${site.url}/#organization` },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Montserrat:wght@300;400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([localBusinessSchema, websiteSchema, faqSchema]) }}
        />
      </head>
      <body className="bg-ivory-100 font-sans text-ink-900 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-300 focus:px-5 focus:py-3 focus:text-emerald-900"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="main">{children}</div>
        <SiteFooter />
        <WhatsAppFloat />
        <GoogleTags />
      </body>
    </html>
  );
}
