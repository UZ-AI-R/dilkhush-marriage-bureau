import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MessageCircle, Plane, ClipboardCheck, FileText, Headset } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Foreign Marriage Offers | Muslim Proposals Abroad",
  description:
    "Foreign marriage offers from DILKHUSH Marriage Bureau, an exclusively Muslim matrimonial bureau in Surat, Gujarat. Overseas and NRI proposals with personal consultation and a custom fee quote.",
  alternates: { canonical: "/foreign-marriage" },
  openGraph: {
    title: "Foreign Marriage Offers | DILKHUSH Marriage Bureau",
    description: "Muslim proposals from families settled abroad. Custom quote after personal consultation.",
    url: "/foreign-marriage",
  },
};

const offers = [
  {
    icon: Globe2,
    title: "Overseas & NRI Matching",
    text: "Proposals for Muslim men and women settled abroad, matched carefully with your background, values and expectations.",
  },
  {
    icon: Headset,
    title: "Personal Consultation",
    text: "We speak with you first to understand your requirements, so there is no guesswork and no surprises.",
  },
  {
    icon: FileText,
    title: "Family & Documentation Guidance",
    text: "Clear guidance on the family steps and documents typically involved, explained in plain language.",
  },
  {
    icon: ClipboardCheck,
    title: "Custom Quote, Clear Terms",
    text: "Foreign marriage services are quoted individually. You know the fee before you commit to anything.",
  },
];

const steps = [
  {
    n: "01",
    title: "Share Your Requirements",
    text: "Register your biodata or message us on WhatsApp with your country of residence, education, and what you are looking for.",
  },
  {
    n: "02",
    title: "Personal Consultation",
    text: "Our team calls you to understand your situation, family expectations and timelines in detail.",
  },
  {
    n: "03",
    title: "Custom Fee Quote",
    text: "We share a clear, individual quote for the foreign marriage service. Proceed only when you are comfortable.",
  },
  {
    n: "04",
    title: "Matching & Introductions",
    text: "We shortlist suitable proposals and arrange family-involved introductions with your consent.",
  },
];

export default function ForeignMarriagePage() {
  return (
    <main>
      <PageHero
        eyebrow="Foreign Marriage Offers"
        title={
          <>
            Proposals from Muslim families <span className="gold-text italic">settled abroad</span>
          </>
        }
        subtitle="Foreign marriage offers are available through DILKHUSH Marriage Bureau. With personal consultation, clear guidance and a custom fee quote, we help you find a respectful match overseas."
        crumbs={[{ label: "Home", href: "/" }, { label: "Foreign Marriage" }]}
      />

      {/* Who it's for */}
      <section className="pattern-ivory relative -mt-14 px-6 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <article className="card-premium flex gap-6 rounded-[2rem] p-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
              <Plane className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-emerald-900">For Muslims living abroad</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                For Muslim men and women settled overseas who want to marry a partner who shares their faith and values.
              </p>
            </div>
          </article>
          <article className="card-premium flex gap-6 rounded-[2rem] p-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold text-emerald-900">For families in India</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                For families in {site.region} seeking a suitable, respectful proposal for their son or daughter from abroad.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* Offers */}
      <section className="bg-white px-6 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What We Offer"
            title={
              <>
                Foreign marriage <span className="gold-text italic">services</span>
              </>
            }
            subtitle="Everything we do for overseas proposals is handled personally, with family involvement and complete discretion."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <article key={o.title} className="card-premium rounded-[1.75rem] p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-100 text-gold-600 ring-1 ring-gold-500/40">
                  <o.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="font-display mt-6 text-2xl font-semibold leading-tight text-emerald-900">{o.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-700">{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="pattern-ivory px-6 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                From enquiry to <span className="gold-text italic">introduction</span>
              </>
            }
          />
          <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="rounded-[1.75rem] border border-gold-500/30 bg-white p-8 shadow-soft">
                <span className="font-display text-5xl font-semibold gold-text">{s.n}</span>
                <h3 className="font-display mt-5 text-2xl font-semibold text-emerald-900">{s.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-700">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Fee note + CTA */}
      <section className="pattern-emerald relative overflow-hidden px-6 py-24 text-center sm:px-8">
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow !text-gold-200">Fee</p>
          <p className="font-display mt-5 text-5xl font-semibold italic gold-text">Custom Quote</p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory-100/80">
            Foreign marriage fees are decided after a personal consultation, based on your requirements. Begin with a
            simple registration or a WhatsApp message and we will take it from there.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register?plan=foreign" className="btn-gold">
              Enquire via Registration
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Assalamu Alaikum, I am interested in foreign marriage offers from DILKHUSH Marriage Bureau.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
