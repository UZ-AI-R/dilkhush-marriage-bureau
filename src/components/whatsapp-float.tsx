import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Assalamu Alaikum, I would like to register with DILKHUSH Marriage Bureau.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DILKHUSH Marriage Bureau on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-5 text-sm font-semibold text-white shadow-[0_18px_40px_-14px_rgba(37,211,102,0.7)] transition hover:-translate-y-1 sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/30" aria-hidden="true" />
        <MessageCircle className="relative h-5 w-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
