import Link from "next/link";
import { ArrowRight, MoonStar } from "lucide-react";
import { LogoEmblem } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="pattern-emerald relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div className="gold-line absolute inset-x-0 top-0" />
      <div className="relative max-w-xl">
        <LogoEmblem className="mx-auto h-24 w-24" />
        <p className="eyebrow mt-8 !text-gold-200">Page Not Found</p>
        <h1 className="font-display mt-5 text-6xl font-semibold text-ivory-50">
          4<span className="gold-text italic">0</span>4
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-ivory-100/80">
          The page you are looking for may have moved. Return to DILKHUSH Marriage Bureau and continue your journey.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">
            <MoonStar className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link href="/register" className="btn-outline-gold">
            Register Now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
