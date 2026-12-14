import { Suspense } from "react";
import Breadcrumb from "@/components/common/Breadcrumb";
import CekReservasiContainer from "@/components/cek-reservasi/CekReservasiContainer";
import { TicketCheck, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Cek Reservasi & E-Tiket • Theo Camp Cijeruk",
  description:
    "Formulir reservasi resmi dan pengecekan e-tiket Theo Camp Cijeruk. Masukkan kode invoice atau lakukan pelunasan kavling dengan sistem pembayaran QRIS otomatis terverifikasi.",
};

export default function CekReservasiPage() {
  return (
    <div className="bg-[#FBFBFC] min-h-screen py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="mb-4">
          <Breadcrumb
            items={[
              { name: "Cek Reservasi & E-Tiket" },
            ]}
          />
        </div>

        {/* Page Main Content with Suspense for useSearchParams */}
        <Suspense
          fallback={
            <div className="p-12 text-center text-gray-500 font-medium">
              Memuat data reservasi...
            </div>
          }
        >
          <CekReservasiContainer />
        </Suspense>

      </div>
    </div>
  );
}
