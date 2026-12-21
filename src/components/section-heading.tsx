import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
};

export function SectionHeading({ eyebrow, title, subtitle, align = "center", tone = "light" }: SectionHeadingProps) {
  const alignClass = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  const titleColor = tone === "light" ? "text-emerald-900" : "text-ivory-50";
  const subColor = tone === "light" ? "text-ink-700" : "text-ivory-100/80";
  return (
    <div className={`flex max-w-3xl flex-col ${alignClass}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`font-display mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl ${titleColor}`}>{title}</h2>
      {subtitle ? <p className={`mt-5 text-base leading-relaxed sm:text-lg ${subColor}`}>{subtitle}</p> : null}
    </div>
  );
}
