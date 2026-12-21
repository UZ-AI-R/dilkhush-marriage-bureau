import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Minus, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { PlanCard } from "@/components/plan-card";
import { SectionHeading } from "@/components/section-heading";
import { ScanToConnect } from "@/components/scan-to-connect";
import { plans, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing & Fees | Registration ₹1,000, Marriage Plans from ₹15,000",
  description:
    "DILKHUSH Marriage Bureau fees: Registration ₹1,000, Regular Marriage ₹15,000, Divorce Marriage ₹20,000, and custom quotes for Foreign Marriage offers. Exclusively for Muslims in Surat, Gujarat.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing & Fees | DILKHUSH Marriage Bureau",
    description: "Transparent fees: Registration ₹1,000, Regular ₹15,000, Divorce ₹20,000, Foreign on custom quote.",
    url: "/pricing",
  },
};

type Cell = boolean | string;

const comparison: { feature: string; values: [Cell, Cell, Cell, Cell] }[] = [
  { feature: "Registration fee", values: ["₹1,000", "Included", "Included", "Included"] },
  { feature: "Biodata creation & verification", values: [true, true, true, true] },
  { feature: "Confidential profile handling", values: [true, true, true, true] },
  { feature: "Shortlisting of compatible profiles", values: [false, true, true, true] },
  { feature: "Family-involved introductions (with consent)", values: [false, true, true, true] },
  { feature: "Sensitive, private handling of your history", values: [false, false, true, false] },
  { feature: "WhatsApp support throughout the process", values: [false, true, false, true] },
  { feature: "Overseas proposal matching", values: [false, false, false, true] },
  { feature: "Personal consultation before fee is quoted", values: [false, false, false, true] },
];

const faqPricing = [
  {
    q: "Is the registration fee separate from the marriage service fee?",
    a: "Yes. The ₹1,000 registration fee creates your verified biodata profile. Regular (₹15,000) and divorce marriage (₹20,000) services are the matchmaking packages you choose after registering. Our team will confirm the exact next steps when we contact you.",
  },
  {
    q: "In what currency are the fees?",
    a: "All fees are displayed and charged in Indian Rupees (₹).",
  },
  {
    q: "How is the foreign marriage fee decided?",
    a: "Foreign marriage offers are priced as a custom quote. We first understand your requirements in a personal consultation, then share a clear fee before you commit to anything.",
  },
  {
    q: "Can I register first and decide later?",
    a: "Yes. You can register for ₹1,000 to create your biodata and then speak with our team about the matchmaking plan that suits you best.",
  },
];

function Mark({ value }: { value: Cell }) {
  if (typeof value === "string") {
    return <span className="font-display text-base font-semibold text-emerald-800">{value}</span>;
  }
  return value ? (
    <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
      <Check className="h-4 w-4" aria-hidden="true" />
    </span>
  ) : (
    <Minus className="mx-auto h-4 w-4 text-ink-500/40" aria-label="Not included" />
  );
}

export default function PricingPage() {
  return (
    <main>
      <PageHero
        eyebrow="Pricing & Fees"
        title={
          <>
            Transparent fees, <span className="gold-text italic">clearly explained</span>
          </>
        }
        subtitle="Every fee is listed in Indian Rupees with exactly what is included. Choose the plan that suits your journey, or speak with us first."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />

      {/* Plan cards */}
      <section className="pattern-ivory relative -mt-14 px-6 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </section>

      {/* UPI payment */}
      <section className="bg-white px-6 py-20 sm:px-8">
        <div className="mx-auto grid max-w-5xl items-center gap-10 rounded-[2rem] border border-gold-500/30 bg-ivory-50 p-7 shadow-card sm:p-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">Secure UPI payment</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-emerald-900 sm:text-4xl">Pay DILKHUSH <span className="gold-text italic">directly</span></h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">Scan this QR code with Google Pay, PhonePe, Paytm or another UPI app. Enter the fee confirmed by our team and check the recipient details before you approve the payment.</p>
            <div className="mt-6 rounded-xl border border-gold-500/30 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">UPI ID</p>
              <p className="mt-1 break-all font-semibold text-emerald-900">patniuzairouu@okhdfcbank</p>
              <a href="upi://pay?pa=patniuzairouu@okhdfcbank&pn=UZ&cu=INR" className="mt-4 inline-flex btn-gold">Open UPI app to pay</a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink-500">Please send the payment screenshot or UPI transaction ID to our WhatsApp after paying. Your registration or service will be confirmed after we verify receipt. Never share your UPI PIN or OTP.</p>
          </div>
          <div className="grid w-full grid-cols-1 items-start gap-6 sm:grid-cols-2">
            <div className="mx-auto w-full max-w-[18rem] rounded-2xl border border-gold-500/30 bg-white p-3 shadow-card">
              <p className="px-2 pt-2 text-center text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">Pay by UPI</p>
              <Image src="/images/dilkhush-upi-qr.webp" alt="DILKHUSH UPI payment QR code for Google Pay, PhonePe and other UPI apps" width={767} height={868} className="h-auto w-full rounded-xl" priority />
              <p className="pt-3 text-center text-sm font-medium text-emerald-900">Scan to pay using any UPI app</p>
            </div>
            <div className="mx-auto w-full max-w-[18rem]">
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">Contact on WhatsApp</p>
              <ScanToConnect />
              <p className="mt-3 text-center text-xs text-ink-500">WhatsApp: +91 75679 32229</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="pattern-ivory px-6 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Compare Plans"
            title={
              <>
                What each plan <span className="gold-text italic">includes</span>
              </>
            }
            subtitle="A side-by-side view so you can choose with confidence."
          />

          <div className="mt-14 overflow-x-auto rounded-[2rem] border border-gold-500/35 bg-white shadow-card">
            <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of DILKHUSH Marriage Bureau plans and inclusions</caption>
              <thead>
                <tr className="pattern-emerald text-ivory-50">
                  <th scope="col" className="px-6 py-6 font-display text-xl font-semibold">
                    Inclusions
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="px-4 py-6 text-center">
                      <span className="block font-display text-xl font-semibold text-gold-100">{p.name}</span>
                      <span className="mt-1 block text-xs font-semibold tracking-wider text-gold-200/90">{p.priceText}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.feature} className={`border-t border-gold-500/15 ${i % 2 === 0 ? "bg-white" : "bg-ivory-50"}`}>
                    <th scope="row" className="px-6 py-4 font-medium text-emerald-900">
                      {row.feature}
                    </th>
                    {row.values.map((v, j) => (
                      <td key={j} className="px-4 py-4 text-center align-middle">
                        <Mark value={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-ink-500">
            Inclusions are a summary and may be confirmed in detail during your consultation. Foreign marriage pricing is
            a custom quote.
          </p>
        </div>
      </section>

      {/* Fee notes */}
      <section className="bg-white px-6 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Good to Know"
              title={
                <>
                  Fee <span className="gold-text italic">questions</span>
                </>
              }
              subtitle="Straight answers to the questions families ask us most often about fees."
            />
          </div>
          <div className="space-y-4 lg:col-span-7">
            {faqPricing.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="faq-item group rounded-2xl border border-gold-500/30 bg-ivory-50 p-6 transition open:border-gold-500/60 open:bg-white sm:p-7"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-6">
                  <span className="font-display text-xl font-semibold text-emerald-900">{f.q}</span>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600 transition-transform duration-300">
                    <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pattern-emerald relative overflow-hidden px-6 py-20 text-center sm:px-8">
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-tight text-ivory-50 sm:text-5xl">
            Ready to take the <span className="gold-text italic">first step</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-ivory-100/80">
            Register for ₹1,000 or message us on WhatsApp. We are here to help you and your family with respect and
            care.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="btn-gold">
              Register for ₹1,000
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Assalamu Alaikum, I would like to know more about the fees at DILKHUSH Marriage Bureau.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
