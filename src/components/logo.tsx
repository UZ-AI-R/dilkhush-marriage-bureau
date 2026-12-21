import { site } from "@/lib/site";

type EmblemProps = {
  className?: string;
};

// Gold heart emblem with crown and two faces, inspired by the DILKHUSH business card.
export function LogoEmblem({ className = "h-16 w-16" }: EmblemProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${site.name} emblem`} fill="none">
      <defs>
        <linearGradient id="dk-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a0" />
          <stop offset="0.45" stopColor="#c9a24a" />
          <stop offset="1" stopColor="#7d5a1f" />
        </linearGradient>
        <linearGradient id="dk-gold-soft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3dc8f" />
          <stop offset="1" stopColor="#b08434" />
        </linearGradient>
      </defs>

      {/* Crown */}
      <path
        d="M70 40 L80 20 L92 32 L100 14 L108 32 L120 20 L130 40 Z"
        fill="url(#dk-gold)"
        stroke="#7d5a1f"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="100" cy="11" r="3" fill="url(#dk-gold)" />
      <circle cx="80" cy="18" r="2.2" fill="url(#dk-gold)" />
      <circle cx="120" cy="18" r="2.2" fill="url(#dk-gold)" />

      {/* Heart */}
      <path
        d="M100 182 C 34 136, 20 102, 28 78 C 38 46, 80 42, 100 72 C 120 42, 162 46, 172 78 C 180 102, 166 136, 100 182 Z"
        fill="#0b2e22"
        stroke="url(#dk-gold)"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M100 166 C 50 128, 40 104, 46 88 C 53 68, 80 66, 100 90 C 120 66, 147 68, 154 88 C 160 104, 150 128, 100 166 Z"
        fill="none"
        stroke="#c9a24a"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Left face (profile facing right) */}
      <path d="M68 104 C 66 84, 84 74, 96 84 C 92 88, 88 96, 92 104 Z" fill="url(#dk-gold-soft)" />
      <circle cx="90" cy="104" r="12" fill="url(#dk-gold-soft)" />
      <path d="M78 130 Q 92 118 106 130 L 106 150 Q 92 156 78 150 Z" fill="url(#dk-gold-soft)" />

      {/* Right face (profile facing left) */}
      <path d="M132 104 C 134 84, 116 74, 104 84 C 108 88, 112 96, 108 104 Z" fill="url(#dk-gold-soft)" />
      <circle cx="110" cy="104" r="12" fill="url(#dk-gold-soft)" />
      <path d="M94 130 Q 108 118 122 130 L 94 150 Q 108 156 122 150 Z" fill="url(#dk-gold-soft)" />

      {/* Laurel sprigs */}
      <g stroke="url(#dk-gold)" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M24 118 Q 14 92 30 66" />
        <path d="M176 118 Q 186 92 170 66" />
      </g>
      <g fill="url(#dk-gold)">
        <ellipse cx="22" cy="96" rx="4" ry="8" transform="rotate(-25 22 96)" />
        <ellipse cx="20" cy="110" rx="4" ry="8" transform="rotate(-10 20 110)" />
        <ellipse cx="30" cy="80" rx="4" ry="8" transform="rotate(25 30 80)" />
        <ellipse cx="178" cy="96" rx="4" ry="8" transform="rotate(25 178 96)" />
        <ellipse cx="180" cy="110" rx="4" ry="8" transform="rotate(10 180 110)" />
        <ellipse cx="170" cy="80" rx="4" ry="8" transform="rotate(-25 170 80)" />
      </g>
    </svg>
  );
}

type WordmarkProps = {
  tone?: "light" | "dark";
  className?: string;
};

// DILKHUSH wordmark with the "MARRIAGE BUREAU" tagline.
export function Wordmark({ tone = "light", className = "" }: WordmarkProps) {
  const main = tone === "light" ? "text-ivory-50" : "text-emerald-900";
  return (
    <div className={`flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[1.9rem] font-bold tracking-[0.12em] ${main}`}>
        DILK<span className="gold-text">HUSH</span>
      </span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.6rem] font-semibold tracking-[0.38em] text-gold-400 sm:text-[0.65rem]">
        <span className="hidden h-px w-4 bg-gold-500/70 sm:block" />
        MARRIAGE BUREAU
        <span className="hidden h-px w-4 bg-gold-500/70 sm:block" />
      </span>
    </div>
  );
}
