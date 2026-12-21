import type { Metadata } from "next";
import { CheckCircle2, Lock, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { RegisterForm } from "@/components/register-form";
import { plans, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Register Your Biodata | Muslim Marriage Registration",
  description:
    "Register your biodata with DILKHUSH Marriage Bureau, an exclusively Muslim matrimonial bureau in Surat, Gujarat. Registration fee ₹1,000. Confidential, verified and family-involved.",
  alternates: { canonical: "/register" },
  openGraph: {
    title: "Register Your Biodata | DILKHUSH Marriage Bureau",
    description: "Create your confidential profile for ₹1,000 registration fee.",
    url: "/register",
  },
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string | string[] }>;
}) {
  const params = await searchParams;
  const plan = Array.isArray(params.plan) ? params.plan[0] : params.plan;

  return (
    <main>
      <PageHero
        eyebrow="Registration"
        title={
          <>
            Begin your <span className="gold-text italic">journey</span> with us
          </>
        }
        subtitle="Complete the secure form below. Our team will verify your biodata and guide you personally through every step, with family involvement welcomed."
        crumbs={[{ label: "Home", href: "/" }, { label: "Register" }]}
        actions={false}
      />

      <section className="pattern-ivory relative -mt-12 px-6 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-12">
          <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="pattern-emerald rounded-[2rem] border border-gold-400/40 p-8 text-ivory-50 shadow-card">
              <p className="eyebrow !text-gold-200">Registration Fee</p>
              <p className="font-display mt-4 text-6xl font-semibold leading-none gold-text">₹1,000</p>
              <p className="mt-3 text-sm text-ivory-100/75">Profile registration fee, in Indian Rupees.</p>
              <div className="gold-line my-6" />
              <ul className="space-y-4 text-sm text-ivory-100/85">
                <li className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  Biodata created and verified by our team
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  Confidential handling of your details
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                  Personalized match suggestions
                </li>
              </ul>
            </div>

            <div className="card-premium rounded-[2rem] p-8">
              <p className="eyebrow">Our Plans</p>
              <ul className="mt-6 divide-y divide-gold-500/20">
                {plans.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-sm font-semibold text-emerald-900">{p.name}</span>
                    <span className="font-display text-xl font-semibold text-emerald-800">{p.priceText}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4">
              {[
                { icon: Lock, text: "Your information is kept strictly confidential." },
                { icon: ShieldCheck, text: "Profiles are verified before they are shared." },
                { icon: Users, text: "Parents and guardians are welcome at every stage." },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-4 rounded-2xl border border-gold-500/25 bg-white/70 p-5">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-ink-700">{item.text}</p>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink("Assalamu Alaikum, I need help with my registration at DILKHUSH Marriage Bureau.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Need help? WhatsApp {site.phoneDisplay}
            </a>
          </aside>

          <div className="lg:col-span-8">
            <RegisterForm defaultPlan={plan ?? ""} />
          </div>
        </div>
      </section>
    </main>
  );
}
