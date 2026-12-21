import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { LogoEmblem, Wordmark } from "@/components/logo";
import { mailLink, site, whatsappLink } from "@/lib/site";

const quickLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Our Services", href: "/#services" },
  { label: "Pricing & Fees", href: "/pricing" },
  { label: "Foreign Marriage", href: "/foreign-marriage" },
  { label: "How It Works", href: "/#process" },
  { label: "FAQs", href: "/#faq" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer id="site-footer" className="pattern-emerald relative mt-24 overflow-hidden text-ivory-100">
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <LogoEmblem className="h-16 w-16" />
            <Wordmark tone="light" />
          </div>
          <p className="font-display text-xl italic leading-snug text-gold-200">{site.tagline}</p>
          <p className="max-w-xs text-sm leading-relaxed text-ivory-100/75">
            An exclusively Muslim matrimonial bureau in {site.city}, {site.region}. Trusted profiles, confidential
            matchmaking and family-involved care.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Quick Links</h2>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-ivory-100/80 transition hover:text-gold-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Fees at a Glance</h2>
          <ul className="space-y-3 text-sm text-ivory-100/80">
            <li className="flex justify-between gap-4 border-b border-gold-500/15 pb-3">
              <span>Registration</span>
              <span className="font-semibold text-gold-200">₹1,000</span>
            </li>
            <li className="flex justify-between gap-4 border-b border-gold-500/15 pb-3">
              <span>Regular Marriage</span>
              <span className="font-semibold text-gold-200">₹15,000</span>
            </li>
            <li className="flex justify-between gap-4 border-b border-gold-500/15 pb-3">
              <span>Divorce Marriage</span>
              <span className="font-semibold text-gold-200">₹20,000</span>
            </li>
            <li className="flex justify-between gap-4 pb-1">
              <span>Foreign Marriage</span>
              <span className="font-semibold text-gold-200">Custom Quote</span>
            </li>
          </ul>
        </div>

        <div id="footer-contact">
          <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">Get in Touch</h2>
          <ul className="space-y-4 text-sm text-ivory-100/85">
            <li>
              <a href={`tel:${site.phoneE164}`} className="flex items-center gap-3 transition hover:text-gold-200">
                <Phone className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Assalamu Alaikum, I would like to know more about DILKHUSH Marriage Bureau.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-gold-200"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                WhatsApp Available
              </a>
            </li>
            <li>
              <a href={mailLink()} className="flex items-center gap-3 break-all transition hover:text-gold-200">
                <Mail className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              {site.addressDisplay}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-500/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-ivory-100/65 sm:flex-row sm:px-8">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="tracking-wide">Exclusively for Muslims · {site.addressDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
