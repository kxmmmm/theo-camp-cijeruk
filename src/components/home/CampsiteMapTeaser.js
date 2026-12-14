import Image from "next/image";
import Link from "next/link";
import { Map, Compass, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import Button from "@/components/common/Button";

export default function CampsiteMapTeaser() {
  const legendItems = [
    {
      color: "bg-red-500",
      label: "Merah Kotak",
      desc: "Area Parkir & Pintu Masuk Mobil",
    },
    {
      color: "bg-blue-500",
      label: "Garis Biru",
      desc: "Kavling Camping 1 - 8 (Terisi & Siap Pesan)",
    },
    {
      color: "bg-amber-500",
      label: "Orange",
      desc: "Toilet Shower Air Hangat & Jalur Setapak",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Blueprint Info & Legend */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-camp-green bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                SITE MAP CAMPSITE
              </span>
              <h2 className="mt-3 font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
                Peta Kavling & Tata Letak Theo Camp
              </h2>
              <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                Setiap kavling (Kavling 1 hingga 8) ditata bertingkat dengan pemandangan terbuka. Area parkir luas berdampingan langsung dengan pintu masuk dan akses cepat ke fasilitas sanitasi air hangat.
              </p>
            </div>

            {/* Legend Box */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 space-y-3">
              <p className="text-xs font-bold text-camp-forest uppercase tracking-wider">
                Keterangan Denah Campsite:
              </p>
              <div className="space-y-2.5">
                {legendItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs">
                    <span className={`w-3.5 h-3.5 rounded-full ${item.color} shrink-0 mt-0.5 shadow-2xs`} />
                    <div>
                      <span className="font-bold text-gray-800">{item.label}: </span>
                      <span className="text-gray-600">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Callout Info */}
            <div className="flex items-center gap-3 p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200 text-xs text-camp-forest font-medium">
              <ShieldCheck className="w-5 h-5 text-camp-green shrink-0" />
              <span>Kapasitas Kawasan: 8 Mobil & 12 Tenda (Privat & Tidak Berdesakan)</span>
            </div>

            {/* CTA Button */}
            <div>
              <Button
                href="/reservasi"
                variant="primary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                className="font-bold shadow-md hover:shadow-lg"
              >
                Buka Peta Interaktif Lengkap
              </Button>
            </div>
          </div>

          {/* Right Column: Styled Map Rendering */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-xl bg-gray-900 group">
              <div className="relative h-80 sm:h-96 md:h-[460px] w-full">
                <Image
                  src="/images/campsite-map-teaser.jpg"
                  alt="Denah Peta Kavling Theo Camp Cijeruk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-camp-forest/90 via-transparent to-black/30" />
              </div>

              {/* Overlay Badges on Map */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                <div className="bg-camp-dark/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  THEO CAMP CIJERUK - SITE OVERVIEW
                </div>
                <div className="hidden sm:block bg-white/90 text-gray-800 px-3 py-1 rounded-lg text-[11px] font-bold shadow-xs">
                  Kapasitas 8 Mobil & 12 Tenda
                </div>
              </div>

              {/* Bottom Quick Status Cards */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white/95 backdrop-blur-md p-3 rounded-xl border border-white/30 text-gray-800 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-camp-forest">Kavling 1 - 4 (Atas)</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-md">
                      2 Tersedia
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">Akses mobil sangat dekat ke kavling</p>
                </div>

                <div className="bg-white/95 backdrop-blur-md p-3 rounded-xl border border-white/30 text-gray-800 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-camp-forest">Kavling 5 - 8 (Bawah)</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded-md">
                      3 Tersedia
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">Riverside, dekat gemercik sungai alami</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
