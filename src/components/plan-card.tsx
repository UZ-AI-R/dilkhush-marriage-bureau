import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { iconMap } from "@/components/icon-map";
import type { Plan } from "@/lib/site";

type PlanCardProps = {
  plan: Plan;
  showIncludes?: boolean;
  ctaHref?: string;
};

export function PlanCard({ plan, showIncludes = true, ctaHref }: PlanCardProps) {
  const Icon = iconMap[plan.icon];
  const dark = Boolean(plan.highlight);
  const href = ctaHref ?? `/register?plan=${plan.id}`;
  const isCustom = plan.price === null;

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[2rem] p-8 ${
        dark
          ? "pattern-emerald border border-gold-400/50 text-ivory-50 shadow-card"
          : "card-premium text-ink-900"
      }`}
    >
      {plan.highlight ? (
        <span className="absolute right-6 top-6 rounded-full bg-gold-200 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-emerald-900">
          Most Chosen
        </span>
      ) : null}

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full border ${
          dark ? "border-gold-300/60 bg-emerald-950/40 text-gold-200" : "border-gold-500/40 bg-gold-100/60 text-gold-600"
        }`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      <p className={`mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.22em] ${dark ? "text-gold-200" : "text-gold-600"}`}>
        {plan.label}
      </p>
      <h3 className={`font-display mt-2 text-3xl font-semibold leading-tight ${dark ? "text-ivory-50" : "text-emerald-900"}`}>
        {plan.name}
      </h3>

      <div className="mt-6 flex items-end gap-2">
        {isCustom ? (
          <span className="font-display text-4xl font-semibold leading-none gold-text">Custom Quote</span>
        ) : (
          <>
            <span className={`font-display text-5xl font-semibold leading-none ${dark ? "text-gold-200" : "gold-text"}`}>
              {plan.priceText}
            </span>
          </>
        )}
      </div>
      <p className={`mt-2 text-xs uppercase tracking-[0.16em] ${dark ? "text-ivory-100/60" : "text-ink-500"}`}>
        {isCustom ? "Fee decided after consultation" : "One-time fee · Indian Rupees"}
      </p>

      <p className={`mt-6 text-sm leading-relaxed ${dark ? "text-ivory-100/80" : "text-ink-700"}`}>{plan.tagline}</p>

      {showIncludes ? (
        <ul className={`tick-list mt-6 space-y-3 text-sm ${dark ? "text-ivory-100/85" : "text-ink-700"}`}>
          {plan.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-auto pt-8">
        <Link
          href={href}
          className={`${dark ? "btn-gold" : "btn-emerald"} w-full`}
          aria-label={`${isCustom ? "Enquire about" : "Choose"} ${plan.name}`}
        >
          {isCustom ? "Enquire Now" : "Choose Plan"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
