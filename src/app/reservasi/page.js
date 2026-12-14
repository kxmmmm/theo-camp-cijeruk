import Breadcrumb from "@/components/common/Breadcrumb";
import ReservasiInteractiveContainer from "@/components/reservasi/ReservasiInteractiveContainer";
import { Compass, Sparkles } from "lucide-react";

export const metadata = {
  title: "Peta Interaktif & Reservasi Kavling • Theo Camp Cijeruk",
  description:
    "Pilih kavling camping dan glamping Theo Camp Cijeruk secara visual melalui peta interaktif denah campsite tepi sungai. Real-time ketersediaan dan kalkulasi biaya sewa.",
};

export default function ReservasiPage() {
  return (
    <div className="bg-[#FBFBFC] min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-4">
          <Breadcrumb
            items={[
              { name: "Reservasi & Peta Kavling" },
            ]}
          />
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/80 text-camp-green border border-emerald-200">
              <Compass className="w-3.5 h-3.5" />
              Peta Interaktif 8 Kavling
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-medium">
              • Tapak Terasering Lereng G. Salak
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Peta Interaktif Campsite & Detail Kavling
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600 max-w-3xl leading-relaxed">
            Klik pada kavling mana pun di peta untuk melihat detail harga, kapasitas, dan spesifikasi lengkap.
          </p>
        </div>

        {/* Interactive Main 2-Column Application */}
        <ReservasiInteractiveContainer />

      </div>
    </div>
  );
}
