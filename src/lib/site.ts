// Central source of truth for all brand details, fees, services and copy.
// Edit values here and every page updates automatically.

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dilkhush-marriage-bureau-asy2.netlify.app";

export const site = {
  name: "DILKHUSH Marriage Bureau",
  shortName: "DILKHUSH",
  tagline: "Connecting Hearts, Building Families",
  url: rawUrl.replace(/\/$/, ""),
  phoneDisplay: "+91 75679 32229",
  phoneE164: "+917567932229",
  whatsappNumber: "917567932229",
  email: "disadpatni@gmail.com",
  city: "Surat",
  region: "Gujarat",
  country: "India",
  countryCode: "IN",
  postalCode: "",
  addressDisplay: "Surat, Gujarat, India",
  mapQuery: "DILKHUSH Marriage Bureau, Surat, Gujarat, India",
  mission:
    "To provide a trusted and respectful platform for finding the perfect match and building lifelong bonds.",
  description:
    "DILKHUSH Marriage Bureau is an exclusively Muslim matrimonial bureau in Surat, Gujarat. We offer verified profiles, confidential matchmaking, family involvement, personalized matching, regular and divorce marriage services, and foreign marriage offers.",
  keywords: [
    "Muslim marriage bureau",
    "Muslim matrimonial Surat",
    "Muslim matrimony Gujarat",
    "Muslim marriage bureau Surat",
    "nikah bureau Surat",
    "divorce marriage Muslim",
    "Muslim divorcee marriage",
    "foreign Muslim marriage proposals",
    "Muslim matchmaking India",
    "DILKHUSH marriage bureau",
    "rishta Surat",
  ],
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const mailLink = (subject?: string) =>
  `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export type PlanId = "registration" | "regular" | "divorcee" | "foreign";

export type Plan = {
  id: PlanId;
  name: string;
  label: string;
  priceText: string;
  price: number | null;
  tagline: string;
  includes: string[];
  highlight?: boolean;
  icon: "id" | "ring" | "refresh" | "plane";
};

export const plans: Plan[] = [
  {
    id: "registration",
    name: "Registration",
    label: "Profile registration fee",
    priceText: "₹1,000",
    price: 1000,
    tagline: "Create your confidential biodata and enter our exclusive Muslim matrimonial network.",
    includes: [
      "Detailed biodata profile creation",
      "Verification of the details you submit",
      "Confidential profile handling",
      "Personalized match suggestions",
    ],
    icon: "id",
  },
  {
    id: "regular",
    name: "Regular Marriage",
    label: "First-time marriage",
    priceText: "₹15,000",
    price: 15000,
    tagline: "Complete matchmaking support for Muslim men and women seeking a first marriage.",
    includes: [
      "Everything in Registration",
      "Shortlisting of compatible profiles",
      "Family-involved introductions with consent",
      "WhatsApp support throughout the process",
    ],
    highlight: true,
    icon: "ring",
  },
  {
    id: "divorcee",
    name: "Divorce Marriage",
    label: "Re-marriage after divorce",
    priceText: "₹20,000",
    price: 20000,
    tagline: "Discreet and respectful matchmaking for divorced Muslim men and women seeking a fresh start.",
    includes: [
      "Everything in Registration",
      "Sensitive, private handling of your history",
      "Shortlisting of suitable divorced or re-marriage profiles",
      "Family-involved introductions with consent",
    ],
    icon: "refresh",
  },
  {
    id: "foreign",
    name: "Foreign Marriage",
    label: "Overseas proposals",
    priceText: "Custom Quote",
    price: null,
    tagline: "Marriage offers for Muslim men and women settled abroad. Fees are quoted after understanding your requirements.",
    includes: [
      "Overseas and NRI proposal matching",
      "Guidance on required family and documentation steps",
      "Personal consultation before any fee is quoted",
      "Direct WhatsApp coordination",
    ],
    icon: "plane",
  },
];

export const features = [
  {
    title: "Verified & Trusted Profiles",
    text: "Every biodata is reviewed and details are checked before a profile is shared with any family.",
    icon: "shield",
  },
  {
    title: "Muslim Matrimonial Services",
    text: "Exclusively for Muslim men and women. Our entire network is built on Islamic values and respect.",
    icon: "users",
  },
  {
    title: "Family Involvement",
    text: "Parents and guardians are welcome at every stage, from the first introduction to the nikah.",
    icon: "heart",
  },
  {
    title: "Confidential & Secure",
    text: "Your personal information is shared only with families you approve. Your privacy always comes first.",
    icon: "lock",
  },
  {
    title: "Personalized Matching",
    text: "We study your expectations, background and values to suggest matches that truly fit your life.",
    icon: "handshake",
  },
] as const;

export const services = [
  {
    title: "Regular Marriage Matchmaking",
    text: "Dedicated matchmaking for first-time marriage proposals, with careful shortlisting and family-led introductions.",
    icon: "ring",
    href: "/pricing",
  },
  {
    title: "Divorce Marriage (Re-marriage)",
    text: "Respectful, private support for divorced men and women who want a second chance at a happy, stable family life.",
    icon: "refresh",
    href: "/pricing",
  },
  {
    title: "Foreign Marriage Offers",
    text: "Proposals for Muslim men and women settled overseas, with personal consultation and clear guidance at every step.",
    icon: "plane",
    href: "/foreign-marriage",
  },
  {
    title: "Personalized Matching",
    text: "One-to-one review of your biodata, preferences and values so every suggestion is considered and relevant.",
    icon: "sparkles",
    href: "/#process",
  },
  {
    title: "Family Involvement",
    text: "We keep parents and elders informed and involved, because a lasting marriage is built by two families.",
    icon: "users",
    href: "/#process",
  },
  {
    title: "Confidential Profile Handling",
    text: "Your details stay private. Nothing is shared without your consent, and you control who sees your biodata.",
    icon: "lock",
    href: "/#faq",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Register Your Biodata",
    text: "Fill in the secure registration form or message us on WhatsApp. Share your basic details, family background and partner expectations.",
  },
  {
    step: "02",
    title: "Verification & Review",
    text: "Our team reviews and verifies the details you submit, so that only trusted, complete profiles enter our network.",
  },
  {
    step: "03",
    title: "Personalized Matching",
    text: "We shortlist compatible profiles based on your expectations, values and background, and share them with your consent.",
  },
  {
    step: "04",
    title: "Family Introduction & Nikah",
    text: "We arrange family-involved introductions, guide you through each step, and support you until the nikah.",
  },
] as const;

export const faqs = [
  {
    q: "Is DILKHUSH Marriage Bureau only for Muslims?",
    a: "Yes. DILKHUSH Marriage Bureau is an exclusively Muslim matrimonial bureau. Every registrant must confirm that they are Muslim at the time of registration.",
  },
  {
    q: "What is the registration fee?",
    a: "The profile registration fee is ₹1,000. It covers creating your biodata profile, verification of the details you submit, and entry into our matchmaking network.",
  },
  {
    q: "What are the fees for regular and divorce marriage?",
    a: "Regular marriage services cost ₹15,000 and divorce marriage (re-marriage) services cost ₹20,000. Please see our pricing page for everything included in each plan.",
  },
  {
    q: "Do you offer foreign marriage proposals?",
    a: "Yes. Foreign marriage offers are available for Muslim men and women settled abroad. The fee is a custom quote, decided after we understand your requirements. Contact us on WhatsApp to begin.",
  },
  {
    q: "Is my personal information kept confidential?",
    a: "Yes. Your details are confidential. Your biodata is shared only with families you approve, and never without your consent.",
  },
  {
    q: "How do I register?",
    a: "Use the Register button on our website to complete the online form, or send us a message on WhatsApp at +91 75679 32229 and our team will guide you.",
  },
  {
    q: "Can my family take part in the process?",
    a: "Absolutely. Family involvement is central to our service. Parents and guardians are welcome to join discussions, introductions and every decision along the way.",
  },
  {
    q: "Do you help divorced persons find a match?",
    a: "Yes. Our divorce marriage (re-marriage) service is handled with discretion and respect. Select the Divorce Marriage plan on the registration form.",
  },
] as const;

export const trustPoints = [
  "Muslim Exclusive",
  "Verified Profiles",
  "Confidential & Secure",
  "Family Involvement",
  "WhatsApp Available",
] as const;
