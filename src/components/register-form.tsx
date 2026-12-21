"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import {
  GENDER_OPTIONS,
  MARITAL_OPTIONS,
  PLAN_OPTIONS,
  type FieldErrors,
  type RegistrationInput,
} from "@/lib/registration";
import { trackAdsConversion, trackEvent } from "@/lib/analytics";
import { site, whatsappLink } from "@/lib/site";

const emptyValues: RegistrationInput = {
  plan: "",
  fullName: "",
  gender: "",
  dateOfBirth: "",
  heightCm: "",
  maritalStatus: "",
  education: "",
  occupation: "",
  city: "",
  state: "Gujarat",
  phone: "",
  whatsapp: "",
  email: "",
  familyContactName: "",
  familyContactPhone: "",
  partnerPreferences: "",
  isMuslim: false,
  consentConfidential: false,
  website: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const PLAN_PRICE: Record<string, number> = {
  registration: 1000,
  regular: 15000,
  divorcee: 20000,
};

export function RegisterForm({ defaultPlan = "" }: { defaultPlan?: string }) {
  const initialPlan = PLAN_OPTIONS.some((p) => p.value === defaultPlan) ? defaultPlan : "";
  const [values, setValues] = useState<RegistrationInput>({ ...emptyValues, plan: initialPlan });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        errors?: FieldErrors;
      };

      if (response.ok && payload.ok) {
        setReference(payload.reference ?? "");
        setStatus("success");
        trackEvent("generate_lead", { plan: values.plan });
        trackAdsConversion(PLAN_PRICE[values.plan] ?? 0);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      setErrors(payload.errors ?? { form: "Something went wrong. Please try again." });
      setStatus("error");
      requestAnimationFrame(() => {
        const first = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
        first?.focus();
      });
    } catch {
      setErrors({ form: "Network error. Please check your connection and try again." });
      setStatus("error");
    }
  }

  if (status === "success") {
    const selectedPlan = PLAN_OPTIONS.find((p) => p.value === values.plan);
    const shareMessage = `Assalamu Alaikum, I have registered with DILKHUSH Marriage Bureau. My reference number is ${reference}.`;
    return (
      <div className="arch relative overflow-hidden border border-gold-500/40 bg-white px-8 pb-12 pt-16 text-center shadow-card sm:px-14">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-800 text-gold-200 shadow-gold">
          <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
        </div>
        <p className="eyebrow mt-8">Registration Received</p>
        <h2 className="font-display mt-5 text-4xl font-semibold text-emerald-900">
          Jazakallah Khair, <span className="gold-text italic">{values.fullName.split(" ")[0]}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ink-700">
          Your biodata has been received. Please keep your reference number safe. Our team will contact you on your
          mobile number shortly.
        </p>

        <div className="mx-auto mt-8 max-w-sm rounded-2xl border border-gold-500/40 bg-gold-100/40 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">Your Reference Number</p>
          <p className="font-display mt-2 text-3xl font-semibold tracking-wider text-emerald-900">{reference}</p>
          {selectedPlan ? (
            <p className="mt-3 text-sm text-ink-700">
              Plan: <span className="font-semibold text-emerald-800">{selectedPlan.label}</span> · {selectedPlan.price}
            </p>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={whatsappLink(shareMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-emerald"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Share Reference on WhatsApp
          </a>
          <Link href="/" className="btn-gold">
            Back to Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-8 text-xs text-ink-500">
          Questions? Call {site.phoneDisplay} or email {site.email}.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-12 rounded-[2rem] border border-gold-500/35 bg-white p-6 shadow-card sm:p-10 lg:p-12"
      aria-describedby={errors.form ? "form-error" : undefined}
    >
      {errors.form ? (
        <div id="form-error" role="alert" className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{errors.form}</p>
        </div>
      ) : null}

      {/* 1. Plan */}
      <fieldset>
        <legend className="mb-2 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
          <Step n="1" /> Choose your plan
        </legend>
        <p className="mb-6 text-sm text-ink-500">Select the service that best fits your needs.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {PLAN_OPTIONS.map((p) => {
            const selected = values.plan === p.value;
            return (
              <label
                key={p.value}
                className={`group relative flex cursor-pointer flex-col rounded-2xl border p-5 transition ${
                  selected
                    ? "border-gold-500 bg-gold-100/50 shadow-[0_0_0_4px_rgba(201,162,74,0.18)]"
                    : "border-emerald-900/10 bg-ivory-50 hover:border-gold-400/60"
                }`}
              >
                <input
                  type="radio"
                  name="plan"
                  value={p.value}
                  checked={selected}
                  onChange={() => update("plan", p.value)}
                  className="sr-only"
                  aria-invalid={Boolean(errors.plan)}
                />
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-emerald-900">{p.label}</span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      selected ? "border-gold-600 bg-gold-500" : "border-emerald-900/25"
                    }`}
                    aria-hidden="true"
                  >
                    {selected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
                  </span>
                </span>
                <span className="font-display mt-2 text-2xl font-semibold text-emerald-800">{p.price}</span>
              </label>
            );
          })}
        </div>
        <FieldError message={errors.plan} />
      </fieldset>

      {/* 2. Personal */}
      <fieldset>
        <legend className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
          <Step n="2" /> Personal details
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Full name" required error={errors.fullName} className="sm:col-span-2">
            <input
              className="input-premium"
              name="fullName"
              autoComplete="name"
              placeholder="As per your official documents"
              value={values.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
            />
          </Field>

          <Field label="Gender" required error={errors.gender}>
            <select
              className="input-premium"
              name="gender"
              value={values.gender}
              onChange={(e) => update("gender", e.target.value)}
              aria-invalid={Boolean(errors.gender)}
            >
              <option value="">Select gender</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Date of birth" required error={errors.dateOfBirth}>
            <input
              className="input-premium"
              type="date"
              name="dateOfBirth"
              value={values.dateOfBirth}
              onChange={(e) => update("dateOfBirth", e.target.value)}
              aria-invalid={Boolean(errors.dateOfBirth)}
            />
          </Field>

          <Field label="Marital status" required error={errors.maritalStatus}>
            <select
              className="input-premium"
              name="maritalStatus"
              value={values.maritalStatus}
              onChange={(e) => update("maritalStatus", e.target.value)}
              aria-invalid={Boolean(errors.maritalStatus)}
            >
              <option value="">Select status</option>
              {MARITAL_OPTIONS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Height (cm)" error={errors.heightCm} hint="Optional, e.g. 165">
            <input
              className="input-premium"
              type="number"
              inputMode="numeric"
              name="heightCm"
              min={120}
              max={230}
              placeholder="e.g. 165"
              value={values.heightCm}
              onChange={(e) => update("heightCm", e.target.value)}
              aria-invalid={Boolean(errors.heightCm)}
            />
          </Field>

          <Field label="Highest education" required error={errors.education}>
            <input
              className="input-premium"
              name="education"
              placeholder="e.g. B.Com, M.Tech, Diploma"
              value={values.education}
              onChange={(e) => update("education", e.target.value)}
              aria-invalid={Boolean(errors.education)}
            />
          </Field>

          <Field label="Occupation" required error={errors.occupation}>
            <input
              className="input-premium"
              name="occupation"
              placeholder="e.g. Business, Teacher, Engineer"
              value={values.occupation}
              onChange={(e) => update("occupation", e.target.value)}
              aria-invalid={Boolean(errors.occupation)}
            />
          </Field>
        </div>
      </fieldset>

      {/* 3. Contact */}
      <fieldset>
        <legend className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
          <Step n="3" /> Location & contact
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="City" required error={errors.city}>
            <input
              className="input-premium"
              name="city"
              autoComplete="address-level2"
              placeholder="e.g. Surat"
              value={values.city}
              onChange={(e) => update("city", e.target.value)}
              aria-invalid={Boolean(errors.city)}
            />
          </Field>

          <Field label="State" required error={errors.state}>
            <input
              className="input-premium"
              name="state"
              autoComplete="address-level1"
              value={values.state}
              onChange={(e) => update("state", e.target.value)}
              aria-invalid={Boolean(errors.state)}
            />
          </Field>

          <Field label="Mobile number" required error={errors.phone} hint="10-digit Indian mobile number">
            <input
              className="input-premium"
              type="tel"
              inputMode="tel"
              name="phone"
              autoComplete="tel-national"
              placeholder="e.g. 75679 32229"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
            />
          </Field>

          <Field label="WhatsApp number" error={errors.whatsapp} hint="Optional, if different from mobile">
            <input
              className="input-premium"
              type="tel"
              inputMode="tel"
              name="whatsapp"
              placeholder="e.g. 75679 32229"
              value={values.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
              aria-invalid={Boolean(errors.whatsapp)}
            />
          </Field>

          <Field label="Email address" error={errors.email} hint="Optional" className="sm:col-span-2">
            <input
              className="input-premium"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
            />
          </Field>
        </div>
      </fieldset>

      {/* 4. Family & preferences */}
      <fieldset>
        <legend className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
          <Step n="4" /> Family & partner preferences
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Family contact name" error={errors.familyContactName} hint="Father, mother, guardian or sibling">
            <input
              className="input-premium"
              name="familyContactName"
              placeholder="Name of family member"
              value={values.familyContactName}
              onChange={(e) => update("familyContactName", e.target.value)}
              aria-invalid={Boolean(errors.familyContactName)}
            />
          </Field>

          <Field label="Family contact mobile" error={errors.familyContactPhone} hint="Optional">
            <input
              className="input-premium"
              type="tel"
              inputMode="tel"
              name="familyContactPhone"
              placeholder="e.g. 98765 43210"
              value={values.familyContactPhone}
              onChange={(e) => update("familyContactPhone", e.target.value)}
              aria-invalid={Boolean(errors.familyContactPhone)}
            />
          </Field>

          <Field label="Partner expectations" error={errors.partnerPreferences} hint="Optional. Age, education, family background, values." className="sm:col-span-2">
            <textarea
              className="input-premium min-h-32 resize-y"
              name="partnerPreferences"
              rows={4}
              maxLength={2000}
              placeholder="Share what matters most to you and your family in a partner."
              value={values.partnerPreferences}
              onChange={(e) => update("partnerPreferences", e.target.value)}
              aria-invalid={Boolean(errors.partnerPreferences)}
            />
          </Field>
        </div>
      </fieldset>

      {/* 5. Declarations */}
      <fieldset>
        <legend className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
          <Step n="5" /> Declarations
        </legend>
        <div className="space-y-4">
          <CheckboxRow
            checked={values.isMuslim}
            onChange={(v) => update("isMuslim", v)}
            error={errors.isMuslim}
            label="I confirm that I am a Muslim. DILKHUSH Marriage Bureau is exclusively for Muslim men and women."
          />
          <CheckboxRow
            checked={values.consentConfidential}
            onChange={(v) => update("consentConfidential", v)}
            error={errors.consentConfidential}
            label="I consent to my details being handled confidentially and shared only with families I approve, and I confirm the information provided is accurate."
          />
        </div>

        {/* Honeypot, hidden from people, visible to bots */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={(e) => update("website", e.target.value)}
            />
          </label>
        </div>
      </fieldset>

      <div className="flex flex-col gap-5 border-t border-gold-500/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-ink-500">
          Your information is kept confidential and used only for matchmaking through {site.name}.
        </p>
        <button type="submit" disabled={status === "submitting"} className="btn-gold disabled:cursor-not-allowed disabled:opacity-70 sm:min-w-[16rem]">
          {status === "submitting" ? "Submitting…" : "Submit Registration"}
          {status === "submitting" ? null : <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}

function Step({ n }: { n: string }) {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-gold-200">
      {n}
    </span>
  );
}

function Field({
  label,
  required,
  error,
  hint,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <span className="label-premium">
        {label}
        {required ? <span className="ml-1 text-gold-600">*</span> : null}
      </span>
      {children}
      {error ? <FieldError message={error} /> : hint ? <p className="mt-2 text-xs text-ink-500">{hint}</p> : null}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-red-700" role="alert">
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function CheckboxRow({
  checked,
  onChange,
  label,
  error,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  error?: string;
}) {
  return (
    <div>
      <label
        className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 text-sm leading-relaxed transition ${
          error ? "border-red-300 bg-red-50/60" : checked ? "border-gold-500/60 bg-gold-100/40" : "border-emerald-900/10 bg-ivory-50 hover:border-gold-400/50"
        }`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-emerald-700"
          aria-invalid={Boolean(error)}
        />
        <span className="text-ink-700">{label}</span>
      </label>
      <FieldError message={error} />
    </div>
  );
}
