import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  crumbs: Crumb[];
  actions?: boolean;
};

export function PageHero({ eyebrow, title, subtitle, crumbs, actions = true }: PageHeroProps) {
  return (
    <section className="pattern-emerald relative overflow-hidden">
      <div className="gold-line absolute inset-x-0 bottom-0" />
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-200/80">
          {crumbs.map((c, i) => (
            <span key={`${c.label}-${i}`} className="flex items-center gap-2">
              {c.href ? (
                <Link href={c.href} className="transition hover:text-gold-100">
                  {c.label}
                </Link>
              ) : (
                <span className="text-gold-100">{c.label}</span>
              )}
              {i < crumbs.length - 1 ? <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" /> : null}
            </span>
          ))}
        </nav>
        <p className="eyebrow !text-gold-200">{eyebrow}</p>
        <h1 className="font-display mt-5 max-w-4xl text-5xl font-semibold leading-[1.05] text-ivory-50 sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-100/80 sm:text-lg">{subtitle}</p>
        {actions ? (
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/register" className="btn-gold">
              Register Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/#contact" className="btn-outline-gold">
              Contact Us
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
