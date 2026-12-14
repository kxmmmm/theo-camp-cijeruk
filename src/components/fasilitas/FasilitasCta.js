import { CalendarCheck, MessageCircle, Check } from "lucide-react";
import Button from "@/components/common/Button";
import { siteConfig } from "@/data/navigation";
import { buildWhatsAppLink } from "@/lib/formatters";

const perks = ["Bebas Biaya Reschedule", "Listrik & Air Hangat 24 Jam", "Parkir Mobil Tepat di Samping Camp"];

/** Banner ajakan (CTA) penutup halaman Fasilitas. */
export default function FasilitasCta() {
  return (
    <section className="relative bg-[#1B4332] overflow-hidden">
      {/* Efek latar organik (Figma: "Ambient organic backdrop effect" & "Overlay+Blur") */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#006C48] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-16 w-80 h-80 rounded-full bg-[#92F7C3] opacity-20 blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-20 text-center text-white">
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold tracking-widest text-camp-mint-accent">
          SLOT WEEKEND CEPAT PENUH
        </span>
        <h2 className="mt-4 font-heading font-extrabold text-2xl md:text-4xl leading-tight">
          Siap Merasakan Kesejukan Alami Theo Camp Cijeruk?
        </h2>
        <p className="mt-4 text-sm md:text-base text-emerald-100/80 leading-relaxed max-w-2xl mx-auto">
          Pilih kavling favorit Anda sekarang sebelum kehabisan slot akhir pekan ini, atau hubungi
          Ranger lapangan kami via WhatsApp untuk reservasi langsung.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href="/reservasi" variant="primary" size="lg" icon={CalendarCheck} className="w-full sm:w-auto">
            Pilih Kavling & Cek Tanggal
          </Button>
          <Button
            href={buildWhatsAppLink(siteConfig.rangerPhoneRaw, "Halo Ranger Theo Camp, saya ingin reservasi.")}
            variant="ghost"
            size="lg"
            icon={MessageCircle}
            className="w-full sm:w-auto !text-white border border-white/30 hover:!bg-white/10"
          >
            Tanya via WhatsApp ({siteConfig.rangerPhone})
          </Button>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-emerald-100/90">
          {perks.map((perk) => (
            <li key={perk} className="flex items-center gap-1.5">
              <Check className="w-4 h-4 text-camp-mint-accent" /> {perk}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
