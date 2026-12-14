import Link from "next/link";
import {
  ShowerHead,
  Building2,
  Zap,
  Flame,
  Store,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function FacilitiesHighlights() {
  const facilities = [
    {
      icon: ShowerHead,
      title: "Toilet Bersih & Water Heater",
      description:
        "4 bilik toilet duduk higienis dengan pemanas air otomatis, wastafel cuci piring, dan cermin bersih.",
    },
    {
      icon: Building2,
      title: "Musholla Asri & Tempat Wudhu",
      description:
        "Musholla terbuka beralas kayu alami dengan air wudhu mengalir langsung dari mata air Gunung Salak.",
    },
    {
      icon: Zap,
      title: "Listrik di Tiap Kavling",
      description:
        "Colokan listrik tahan cuaca di setiap kavling untuk charge smartphone, gadget, dan lampu tenda.",
    },
    {
      icon: Flame,
      title: "Api Unggun & Kayu Bakar",
      description:
        "Area api unggun komunal dan ketersediaan kayu bakar pinus kering siap pakai yang dapat dibeli di ranger post.",
    },
    {
      icon: Store,
      title: "Warung Ranger & Sewa Alat",
      description:
        "Menyediakan mie rebus, kopi panas, gas portable, flysheet, matras, sleeping bag, hingga panggangan BBQ.",
    },
    {
      icon: ShieldCheck,
      title: "Keamanan & Ranger 24 Jam",
      description:
        "Petugas ranger siaga di pos jaga malam untuk kenyamanan keluarga dan penanganan cepat tanggap darurat.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50/70 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-camp-green bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
            KENYAMANAN MAKSIMAL
          </span>
          <h2 className="mt-3 font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Fasilitas Penunjang Berkemah
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600">
            Disediakan untuk memastikan keluarga dan para pemula dapat berkemah tanpa kekhawatiran fasilitas umum.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {facilities.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-gray-200 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-camp-green flex items-center justify-center mb-5 group-hover:bg-camp-green group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-camp-forest mb-2">
                  {fac.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {fac.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Link */}
        <div className="mt-12 text-center">
          <Link
            href="/fasilitas"
            className="inline-flex items-center gap-2 text-sm font-bold text-camp-green hover:text-emerald-800 transition-colors bg-white px-5 py-2.5 rounded-xl border border-emerald-200 shadow-2xs hover:shadow-xs"
          >
            <span>Pelajari Semua Fasilitas & SOP Campsite</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
