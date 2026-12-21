import QRCode from "qrcode";
import { MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

// Server-rendered QR code that opens a WhatsApp chat with DILKHUSH Marriage Bureau.
export async function ScanToConnect() {
  const link = whatsappLink("Assalamu Alaikum, I scanned the QR code and would like to connect with DILKHUSH Marriage Bureau.");
  const svg = await QRCode.toString(link, {
    type: "svg",
    margin: 1,
    errorCorrectionLevel: "M",
    color: { dark: "#0b2e22", light: "#ffffff" },
  });

  return (
    <div className="mx-auto w-full max-w-[18rem]">
      <div className="arch relative border border-gold-500/50 bg-linear-to-b from-ivory-50 to-gold-100/40 px-7 pb-8 pt-10 shadow-card">
        <p className="font-display text-center text-2xl font-semibold leading-none gold-text">SCAN TO</p>
        <p className="font-display text-center text-2xl font-semibold leading-none text-emerald-900">CONNECT</p>
        <div className="gold-line mx-auto my-4 w-2/3" />
        <div
          className="mx-auto w-full rounded-2xl bg-white p-3 shadow-inner [&_svg]:h-auto [&_svg]:w-full"
          role="img"
          aria-label={`QR code linking to WhatsApp chat with ${site.name}`}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-emerald mt-6 w-full !px-4 !py-3 text-sm"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Open WhatsApp
        </a>
      </div>
    </div>
  );
}
