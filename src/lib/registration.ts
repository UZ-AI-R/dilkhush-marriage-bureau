// Shared registration rules, used by the API route (server) and the form (client).

export const GENDER_OPTIONS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
] as const;

export const MARITAL_OPTIONS = [
  { value: "never_married", label: "Never married" },
  { value: "divorced", label: "Divorced" },
  { value: "widowed", label: "Widowed" },
] as const;

export const PLAN_OPTIONS = [
  { value: "registration", label: "Registration", price: "₹1,000" },
  { value: "regular", label: "Regular Marriage", price: "₹15,000" },
  { value: "divorcee", label: "Divorce Marriage", price: "₹20,000" },
  { value: "foreign", label: "Foreign Marriage", price: "Custom Quote" },
] as const;

export type GenderValue = (typeof GENDER_OPTIONS)[number]["value"];
export type MaritalValue = (typeof MARITAL_OPTIONS)[number]["value"];
export type PlanValue = (typeof PLAN_OPTIONS)[number]["value"];

export type RegistrationInput = {
  plan: string;
  fullName: string;
  gender: string;
  dateOfBirth: string;
  heightCm: string;
  maritalStatus: string;
  education: string;
  occupation: string;
  city: string;
  state: string;
  phone: string;
  whatsapp: string;
  email: string;
  familyContactName: string;
  familyContactPhone: string;
  partnerPreferences: string;
  isMuslim: boolean;
  consentConfidential: boolean;
  website: string; // honeypot, must stay empty
};

export type CleanRegistration = {
  plan: PlanValue;
  fullName: string;
  gender: GenderValue;
  dateOfBirth: string;
  heightCm: number | null;
  maritalStatus: MaritalValue;
  education: string;
  occupation: string;
  city: string;
  state: string;
  phone: string;
  whatsapp: string | null;
  email: string | null;
  familyContactName: string | null;
  familyContactPhone: string | null;
  partnerPreferences: string | null;
  isMuslim: boolean;
  consentConfidential: boolean;
};

export type FieldErrors = Partial<Record<keyof RegistrationInput | "form", string>>;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function normalizeIndianPhone(value: string): string | null {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function calculateAge(dateOfBirth: string, now = new Date()): number {
  const [y, m, d] = dateOfBirth.split("-").map(Number);
  let age = now.getFullYear() - y;
  const monthDiff = now.getMonth() + 1 - m;
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) age -= 1;
  return age;
}

export function validateRegistration(
  raw: unknown,
): { ok: true; data: CleanRegistration } | { ok: false; errors: FieldErrors } {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const errors: FieldErrors = {};

  // Honeypot: bots fill hidden fields. Reject quietly.
  if (str(input.website, 200) !== "") {
    errors.form = "Submission rejected.";
    return { ok: false, errors };
  }

  const plan = str(input.plan, 20);
  const fullName = str(input.fullName, 120);
  const gender = str(input.gender, 10);
  const dateOfBirth = str(input.dateOfBirth, 10);
  const heightRaw = str(input.heightCm, 6);
  const maritalStatus = str(input.maritalStatus, 20);
  const education = str(input.education, 120);
  const occupation = str(input.occupation, 120);
  const city = str(input.city, 120);
  const state = str(input.state, 120);
  const phoneRaw = str(input.phone, 25);
  const whatsappRaw = str(input.whatsapp, 25);
  const email = str(input.email, 160);
  const familyContactName = str(input.familyContactName, 120);
  const familyContactPhoneRaw = str(input.familyContactPhone, 25);
  const partnerPreferences = str(input.partnerPreferences, 2000);

  if (!PLAN_OPTIONS.some((p) => p.value === plan)) errors.plan = "Please select a plan.";

  if (fullName.length < 3) errors.fullName = "Please enter your full name (at least 3 characters).";
  else if (!/^[\p{L}\s.'-]+$/u.test(fullName)) errors.fullName = "Name may contain letters, spaces and . ' - only.";

  if (!GENDER_OPTIONS.some((g) => g.value === gender)) errors.gender = "Please select a gender.";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth) || Number.isNaN(Date.parse(dateOfBirth))) {
    errors.dateOfBirth = "Please enter a valid date of birth.";
  } else {
    const age = calculateAge(dateOfBirth);
    if (age < 18) errors.dateOfBirth = "Applicants must be at least 18 years old.";
    else if (age > 80) errors.dateOfBirth = "Please check the date of birth.";
  }

  let heightCm: number | null = null;
  if (heightRaw !== "") {
    const h = Number(heightRaw);
    if (!Number.isInteger(h) || h < 120 || h > 230) errors.heightCm = "Height should be between 120 and 230 cm.";
    else heightCm = h;
  }

  if (!MARITAL_OPTIONS.some((m) => m.value === maritalStatus)) errors.maritalStatus = "Please select marital status.";

  if (education.length < 2) errors.education = "Please enter your highest education.";
  if (occupation.length < 2) errors.occupation = "Please enter your occupation.";
  if (city.length < 2) errors.city = "Please enter your city.";
  if (state.length < 2) errors.state = "Please enter your state.";

  const phone = normalizeIndianPhone(phoneRaw);
  if (!phone) errors.phone = "Enter a valid 10-digit Indian mobile number.";

  let whatsapp: string | null = null;
  if (whatsappRaw !== "") {
    whatsapp = normalizeIndianPhone(whatsappRaw);
    if (!whatsapp) errors.whatsapp = "Enter a valid 10-digit WhatsApp number, or leave it blank.";
  }

  if (email !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address, or leave it blank.";
  }

  let familyContactPhone: string | null = null;
  if (familyContactPhoneRaw !== "") {
    familyContactPhone = normalizeIndianPhone(familyContactPhoneRaw);
    if (!familyContactPhone) errors.familyContactPhone = "Enter a valid 10-digit mobile number.";
  }

  if (input.isMuslim !== true) errors.isMuslim = "This bureau is exclusively for Muslims. Please confirm to continue.";
  if (input.consentConfidential !== true) {
    errors.consentConfidential = "Please give consent for confidential handling of your details.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      plan: plan as PlanValue,
      fullName,
      gender: gender as GenderValue,
      dateOfBirth,
      heightCm,
      maritalStatus: maritalStatus as MaritalValue,
      education,
      occupation,
      city,
      state,
      phone: phone as string,
      whatsapp,
      email: email || null,
      familyContactName: familyContactName || null,
      familyContactPhone,
      partnerPreferences: partnerPreferences || null,
      isMuslim: true,
      consentConfidential: true,
    },
  };
}
