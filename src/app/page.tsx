import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock3,
  MapPin,
  Mail,
  MessageCircle,
  MoonStar,
  Phone,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { PlanCard } from "@/components/plan-card";
import { ScanToConnect } from "@/components/scan-to-connect";
import { iconMap } from "@/components/icon-map";
import { LogoEmblem } from "@/components/logo";
import {
  faqs,
  features,
  mailLink,
  plans,
  processSteps,
  services,
  site,
  trustPoints,
  whatsappLink,
} from "@/lib/site";

export default function HomePage() {
  const registration = plans[0];
  const regular = plans[1];
  const divorcee = plans[2];
  const foreign = plans[3];

  return (
    <main>
      {/* HERO */}
      <section className="pattern-emerald relative isolate overflow-hidden">
        <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-3xl" />
        <svg
          className="pointer-events-none absolute -left-10 top-0 h-[120%] w-auto opacity-[0.07]"
          viewBox="0 0 200 400"
          fill="none"
          aria-hidden="true"
        >
          <path d="M100 10 C 40 90, 30 170, 30 230 L 30 400 M100 10 C 160 90, 170 170, 170 230 L 170 400 M30 230 Q 100 170 170 230" stroke="#C9A24A" strokeWidth="1.2" />
          <path d="M100 60 C 70 110, 64 160, 64 200 L 64 400 M100 60 C 130 110, 136 160, 136 200 L 136 400" stroke="#C9A24A" strokeWidth="1" />
        </svg>
        <div className="gold-line absolute inset-x-0 bottom-0" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 sm:px-8 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-24">
          <div className="lg:col-span-7">
            <p className="animate-fade-up inline-flex flex-wrap items-center gap-3 rounded-full border border-gold-300/40 bg-emerald-950/40 px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-200">
              <MoonStar className="h-4 w-4" aria-hidden="true" />
              Exclusively Muslim · Surat, Gujarat
            </p>

            <h1 className="animate-fade-up font-display mt-8 text-[3.1rem] font-semibold leading-[1.16] text-ivory-50 sm:text-7xl lg:text-[5.4rem]">
              Connecting Hearts,
              <span className="gold-text mt-2 block pb-2 italic">Building Families</span>
            </h1>

            <p className="animate-fade-up-delay mt-8 max-w-xl text-base leading-relaxed text-ivory-100/80 sm:text-lg">
              {site.name} is a trusted Muslim matrimonial bureau. We help sincere men and women find a partner who shares
              their faith and values, with confidential matchmaking and family involvement at every step.
            </p>

            <div className="animate-fade-up-delay-2 mt-10 flex flex-wrap items-center gap-4">
              <Link href="/register" className="btn-gold">
                Register for ₹1,000
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink("Assalamu Alaikum, I would like to know more about DILKHUSH Marriage Bureau.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Available
              </a>
            </div>

            <ul className="animate-fade-up-delay-2 mt-12 grid max-w-xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {trustPoints.slice(0, 4).map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm font-medium text-ivory-100/90">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-300/15 text-gold-200">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            <div className="animate-float-soft mx-auto flex w-fit items-center justify-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
              <LogoEmblem className="h-40 w-40 sm:h-48 sm:w-48" />
            </div>
            <div className="arch relative mx-auto mt-6 max-w-md border border-gold-300/50 bg-ivory-50 p-8 pt-12 text-center shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-10 sm:pt-14">
              <p className="eyebrow !text-gold-600">Our Fees at a Glance</p>
              <ul className="mt-7 divide-y divide-gold-500/25 text-left">
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm font-semibold text-emerald-900">Registration</span>
                  <span className="font-display text-2xl font-semibold text-emerald-800">₹1,000</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm font-semibold text-emerald-900">Regular Marriage</span>
                  <span className="font-display text-2xl font-semibold text-emerald-800">₹15,000</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm font-semibold text-emerald-900">Divorce Marriage</span>
                  <span className="font-display text-2xl font-semibold text-emerald-800">₹20,000</span>
                </li>
                <li className="flex items-center justify-between gap-4 py-4">
                  <span className="text-sm font-semibold text-emerald-900">Foreign Marriage</span>
                  <span className="font-display text-xl font-semibold italic text-gold-600">Custom Quote</span>
                </li>
              </ul>
              <Link href="/pricing" className="btn-emerald mt-6 w-full">
                View Full Pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section aria-label="Key highlights" className="relative -mt-12 px-6 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-gold-500/30 bg-gold-500/20 shadow-card md:grid-cols-4">
          {[
            { icon: MoonStar, title: "Muslim Exclusive", text: "Only for Muslim men and women" },
            { icon: ShieldCheck, title: "Verified Profiles", text: "Biodata reviewed before sharing" },
            { icon: MapPin, title: "Surat, Gujarat", text: "Rooted in the heart of Gujarat" },
            { icon: Phone, title: site.phoneDisplay, text: "WhatsApp Available" },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-2 bg-ivory-50 px-4 py-7 text-center sm:px-6">
              <item.icon className="h-6 w-6 text-gold-600" aria-hidden="true" />
              <p className="font-display text-xl font-semibold text-emerald-900 sm:text-2xl">{item.title}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-ink-500">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT + MISSION */}
      <section id="about" className="pattern-ivory relative scroll-mt-24 px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              align="left"
              eyebrow="About DILKHUSH"
              title={
                <>
                  A respectful bridge between <span className="gold-text italic">two families</span>
                </>
              }
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-700 sm:text-lg">
              <p>
                {site.name} is a Muslim-exclusive matrimonial bureau based in {site.city}, {site.region}. We exist to help
                sincere Muslim men and women find a partner who shares their faith, values and vision for family life.
              </p>
              <p>
                Every biodata is handled with care and discretion. We believe a marriage is not only between two people,
                but between two families, so we keep parents and elders involved from the first introduction to the
                nikah.
              </p>
              <p>
                Whether you are seeking a first marriage, a re-marriage after divorce, or a proposal from abroad, our team
                guides you personally at every step.
              </p>
            </div>
            <ul className="tick-list mt-8 grid gap-4 text-sm font-medium text-emerald-900 sm:grid-cols-2">
              <li>Muslim-exclusive network</li>
              <li>Family-involved matchmaking</li>
              <li>Confidential biodata handling</li>
              <li>Personal, one-to-one guidance</li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="arch pattern-emerald relative border border-gold-400/50 px-8 pb-12 pt-16 text-center shadow-card sm:px-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-300/60 text-gold-200">
                <MoonStar className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="eyebrow mt-8 !text-gold-200">Our Mission</p>
              <p className="font-display mt-6 text-2xl leading-relaxed text-ivory-50 sm:text-[1.7rem]">
                {site.mission}
              </p>
              <div className="mt-8 flex items-center justify-center gap-3 text-gold-300">
                <span className="h-px w-12 bg-gold-400/60" />
                <Heart2 />
                <span className="h-px w-12 bg-gold-400/60" />
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold-200/80">{site.tagline}</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section id="why" className="scroll-mt-24 bg-ivory-200/60 px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={
              <>
                Five promises we keep for <span className="gold-text italic">every family</span>
              </>
            }
            subtitle="Our service is built on trust, respect and genuine care. These are the principles behind every match we make."
          />

          <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = iconMap[f.icon];
              return (
                <article key={f.title} className="card-premium group rounded-[1.75rem] p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-800 text-gold-200 shadow-[0_10px_24px_-10px_rgba(8,34,25,0.6)] ring-4 ring-gold-100 transition group-hover:scale-105">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-7 text-2xl font-semibold text-emerald-900">{f.title}</h3>
                  <div className="gold-line mt-4 w-16" />
                  <p className="mt-5 text-sm leading-relaxed text-ink-700">{f.text}</p>
                </article>
              );
            })}

            <article className="pattern-emerald flex flex-col justify-between rounded-[1.75rem] border border-gold-400/40 p-8 text-ivory-50 shadow-card">
              <div>
                <p className="eyebrow !text-gold-200">Begin Today</p>
                <h3 className="font-display mt-5 text-3xl font-semibold leading-tight">Your journey starts with one step</h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory-100/80">
                  Register your biodata in minutes, or message us on WhatsApp for personal guidance.
                </p>
              </div>
              <Link href="/register" className="btn-gold mt-8">
                Start Registration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="pattern-emerald relative scroll-mt-24 px-6 py-24 sm:px-8 sm:py-32">
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            tone="dark"
            eyebrow="Our Services"
            title={
              <>
                Matchmaking designed around <span className="gold-text italic">your life</span>
              </>
            }
            subtitle="From a first marriage to a re-marriage or a proposal from overseas, every service is handled with discretion and care."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <article
                  key={s.title}
                  className="group flex flex-col rounded-[1.75rem] border border-gold-400/25 bg-emerald-950/35 p-8 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-gold-300/60 hover:bg-emerald-950/55"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-gold-200 to-gold-600 text-emerald-900 shadow-gold">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-7 text-2xl font-semibold text-ivory-50">{s.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ivory-100/75">{s.text}</p>
                  <Link
                    href={s.href}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-gold-200 transition group-hover:gap-3 hover:text-gold-100"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="pattern-ivory scroll-mt-24 px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Fees & Plans"
            title={
              <>
                Clear, <span className="gold-text italic">transparent</span> fees
              </>
            }
            subtitle="All fees are in Indian Rupees (₹). Choose the plan that suits your journey, and reach out to us if you need guidance."
          />

          <div className="mt-16 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
            <PlanCard plan={registration} />
            <PlanCard plan={regular} />
            <PlanCard plan={divorcee} />
            <PlanCard plan={foreign} />
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-ink-500">
            Foreign marriage fees are quoted individually after a personal consultation. For the complete breakdown of
            inclusions, visit our{" "}
            <Link href="/pricing" className="font-semibold text-gold-600 underline decoration-gold-500/50 underline-offset-4 hover:text-emerald-800">
              pricing page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="scroll-mt-24 bg-white px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="How It Works"
            title={
              <>
                Four simple steps to a <span className="gold-text italic">lasting bond</span>
              </>
            }
            subtitle="A clear, supportive process from your first registration to the nikah."
          />

          <ol className="relative mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="gold-line absolute left-[12%] right-[12%] top-8 hidden lg:block" aria-hidden="true" />
            {processSteps.map((p) => (
              <li key={p.step} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-500 bg-ivory-50 font-display text-2xl font-semibold text-emerald-800 shadow-[0_10px_30px_-12px_rgba(201,162,74,0.7)]">
                  {p.step}
                </div>
                <h3 className="font-display mt-7 text-2xl font-semibold text-emerald-900">{p.title}</h3>
                <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-ink-700">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FOREIGN MARRIAGE BAND */}
      <section aria-labelledby="foreign-heading" className="relative overflow-hidden bg-emerald-800 px-6 py-24 text-ivory-50 sm:px-8 sm:py-28">
        <div className="pattern-emerald absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="gold-line absolute inset-x-0 bottom-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-gold-200">Foreign Marriage Offers</p>
            <h2 id="foreign-heading" className="font-display mt-5 text-4xl font-semibold leading-[1.1] sm:text-5xl">
              Proposals from Muslim families <span className="gold-text italic">settled abroad</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-100/80 sm:text-lg">
              Foreign marriage offers are available through DILKHUSH Marriage Bureau. Share your requirements with us and
              we will guide you personally, with a custom fee quoted after consultation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/foreign-marriage" className="btn-gold">
                Explore Foreign Marriage
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink("Assalamu Alaikum, I am interested in foreign marriage offers from DILKHUSH Marriage Bureau.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="arch border border-gold-300/40 bg-emerald-950/40 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-200">Foreign Marriage at a glance</p>
              <ul className="tick-list mt-6 space-y-4 text-sm text-ivory-100/85">
                <li>Overseas and NRI proposal matching</li>
                <li>Personal consultation before any fee</li>
                <li>Guidance on family and documentation steps</li>
                <li>Direct coordination on WhatsApp</li>
              </ul>
              <div className="mt-8 border-t border-gold-500/30 pt-6">
                <p className="text-xs uppercase tracking-[0.18em] text-ivory-100/60">Fee</p>
                <p className="font-display mt-1 text-3xl font-semibold italic gold-text">Custom Quote</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="pattern-ivory scroll-mt-24 px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Frequently Asked"
              title={
                <>
                  Questions, <span className="gold-text italic">answered</span>
                </>
              }
              subtitle="Everything you need to know about registration, fees and our services. Can't find your answer? Message us directly."
            />
            <div className="mt-10 flex flex-col gap-4 sm:flex-row lg:flex-col">
              <a
                href={whatsappLink("Assalamu Alaikum, I have a question about DILKHUSH Marriage Bureau.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <Link href="/register" className="btn-gold">
                Register Now
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                className="faq-item group rounded-2xl border border-gold-500/30 bg-white/80 p-6 shadow-soft transition open:border-gold-500/60 open:bg-white sm:p-7"
                open={i === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-left">
                  <span className="font-display text-xl font-semibold text-emerald-900 sm:text-2xl">{f.q}</span>
                  <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600 transition-transform duration-300">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-ink-700 sm:text-base">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 bg-ivory-200/60 px-6 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Contact Us"
            title={
              <>
                We would love to <span className="gold-text italic">hear from you</span>
              </>
            }
            subtitle="Reach out by phone, WhatsApp or email, or visit us in Surat. Our team will respond with care."
          />

          <div className="mt-16 grid items-start gap-10 lg:grid-cols-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <a href={`tel:${site.phoneE164}`} className="card-premium flex items-start gap-5 rounded-3xl p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Call Us</span>
                  <span className="font-display mt-1 block text-2xl font-semibold text-emerald-900">{site.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={whatsappLink("Assalamu Alaikum, I would like to know more about DILKHUSH Marriage Bureau.")}
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium flex items-start gap-5 rounded-3xl p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">WhatsApp</span>
                  <span className="font-display mt-1 block text-2xl font-semibold text-emerald-900">WhatsApp Available</span>
                </span>
              </a>
              <a href={mailLink("Enquiry from website")} className="card-premium flex items-start gap-5 rounded-3xl p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Email</span>
                  <span className="font-display mt-1 block break-all text-xl font-semibold text-emerald-900 sm:text-2xl">
                    {site.email}
                  </span>
                </span>
              </a>
              <div className="card-premium flex items-start gap-5 rounded-3xl p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-gold-200">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Visit Us</span>
                  <span className="font-display mt-1 block text-2xl font-semibold text-emerald-900">{site.addressDisplay}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-[2rem] border border-gold-500/40 shadow-card">
                <iframe
                  title="DILKHUSH Marriage Bureau location on Google Maps, Surat, Gujarat"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                  className="h-[26rem] w-full border-0 lg:h-full lg:min-h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-ink-500">
                <Clock3 className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                Message us on WhatsApp for the fastest response.
              </p>
            </div>

            <div className="lg:col-span-3">
              <ScanToConnect />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section aria-label="Call to action" className="pattern-emerald relative overflow-hidden px-6 py-20 text-center sm:px-8">
        <div className="gold-line absolute inset-x-0 top-0" />
        <div className="relative mx-auto max-w-3xl">
          <LogoEmblem className="mx-auto h-24 w-24" />
          <h2 className="font-display mt-6 text-4xl font-semibold leading-tight text-ivory-50 sm:text-5xl">
            Begin your journey with <span className="gold-text italic">{site.shortName}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-ivory-100/80">
            Register your biodata for ₹1,000 and let our team guide you toward a respectful, lasting match.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="btn-gold">
              Register Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`tel:${site.phoneE164}`} className="btn-outline-gold">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function Heart2() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold-300" fill="none" aria-hidden="true">
      <path
        d="M12 20 C 5 15, 3 11.5, 3 8.8 C 3 6.2, 5 4.5, 7.4 4.5 C 9.2 4.5, 10.8 5.5, 12 7.2 C 13.2 5.5, 14.8 4.5, 16.6 4.5 C 19 4.5, 21 6.2, 21 8.8 C 21 11.5, 19 15, 12 20 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
