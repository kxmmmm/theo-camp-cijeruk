import { Map } from "lucide-react";
import Button from "@/components/common/Button";

/** Banner "Penataan Resmi Lapangan" yang mengarah ke peta interaktif. */
export default function LayoutReferenceBanner() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-[#EDEEF0] rounded-2xl p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4 max-w-3xl">
            <div className="w-12 h-12 rounded-xl bg-camp-forest text-camp-mint flex items-center justify-center shrink-0">
              <Map className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-camp-green">PENATAAN RESMI LAPANGAN</span>
              <h2 className="mt-1 font-heading font-bold text-lg md:text-xl text-camp-forest">
                Lihat Posisi Kavling 1-8 Sesuai Denah
              </h2>
              <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                Semua fasilitas (parkir mobil berdampingan kavling 1-4, toilet 15m dari kavling 5-8,
                pintu masuk berpagar) tertata rapi demi kenyamanan dan privasi Anda.
              </p>
            </div>
          </div>
          <Button href="/reservasi" variant="dark" className="shrink-0">
            Buka Peta Interaktif Kavling
          </Button>
        </div>
      </div>
    </section>
  );
}
