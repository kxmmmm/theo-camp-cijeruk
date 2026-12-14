import { MapPin, Navigation, Phone, ExternalLink, Mountain } from "lucide-react";
import Button from "@/components/common/Button";
import { siteConfig } from "@/data/navigation";

export default function LocationMapBanner() {
  const address = "Jl. Pasir Pogor, Desa Cipelang, Kec. Cijeruk, Kabupaten Bogor, Jawa Barat 16740. Hanya 45 menit dari Gerbang Tol Cigombong (Bocimi) dengan panorama perkebunan teh dan bukit pinus.";

  return (
    <section className="py-14 md:py-20 bg-camp-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Card */}
        <div className="bg-[#EDEEF0] rounded-3xl p-8 sm:p-10 md:p-12 border border-camp-border flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider bg-camp-forest text-white">
                POS KOORDINASI RESMI THEO CAMP
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-camp-green">
                <Mountain className="w-3.5 h-3.5" />
                Elevasi Lapangan: 780 mdpl • Cipelang Valley
              </span>
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-camp-forest tracking-tight">
              Datang Langsung atau Pandu Navigasi Anda
            </h2>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {address}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="https://maps.google.com/?q=Theo+Camp+Cijeruk+Bogor"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-camp-forest hover:bg-camp-green text-white font-heading font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
            >
              <Navigation className="w-4 h-4 text-camp-mint" />
              <span>Buka di Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>

            <a
              href={`tel:${siteConfig.rangerPhoneRaw}`}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-gray-50 text-camp-forest border border-gray-300 font-heading font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-2xs active:scale-98"
            >
              <Phone className="w-4 h-4 text-camp-green" />
              <span>Hubungi Telepon Resepsionis</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
