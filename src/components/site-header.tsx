import Link from "next/link";
import { ArrowRight, Menu, Phone } from "lucide-react";
import { LogoEmblem, Wordmark } from "@/components/logo";
import { site } from "@/lib/site";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Foreign Marriage", href: "/foreign-marriage" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold-500/20 bg-ivory-100/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ivory-100/75">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-3">
          <LogoEmblem className="h-14 w-14 shrink-0 drop-shadow-sm" />
          <Wordmark tone="dark" className="hidden min-[400px]:flex" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-[0.8rem] font-medium uppercase tracking-[0.14em] text-emerald-800 transition-colors hover:text-gold-600"
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.phoneE164}`}
            className="hidden items-center gap-2 text-sm font-semibold text-emerald-800 transition-colors hover:text-gold-600 2xl:flex"
          >
            <Phone className="h-4 w-4 text-gold-600" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
          <Link href="/register" className="btn-emerald hidden !px-5 !py-2.5 text-[0.85rem] sm:inline-flex">
            Register Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <details className="group relative xl:hidden">
            <summary
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-gold-500/50 text-emerald-800 transition hover:bg-gold-100 [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-14 w-[min(88vw,22rem)] overflow-hidden rounded-3xl border border-gold-500/30 bg-ivory-50 shadow-card">
              <div className="pattern-emerald px-6 py-5">
                <p className="font-display text-xl font-semibold text-gold-200">Navigate</p>
                <p className="mt-1 text-xs tracking-[0.2em] text-gold-300/80">MUSLIM MATRIMONIAL BUREAU</p>
              </div>
              <nav aria-label="Mobile" className="flex flex-col p-3">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-2xl px-4 py-3 text-[0.95rem] font-medium text-emerald-800 transition hover:bg-gold-100/70"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link href="/register" className="btn-gold mx-1 mt-2 !py-3">
                  Register Now
                </Link>
                <a href={`tel:${site.phoneE164}`} className="mt-2 px-4 py-3 text-sm font-semibold text-emerald-800">
                  Call {site.phoneDisplay}
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
