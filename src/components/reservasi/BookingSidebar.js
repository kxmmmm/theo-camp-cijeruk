"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Users, Maximize2, Car, ArrowRight, Lock } from "lucide-react";
import { formatRupiah } from "@/lib/formatters";
import { addOnsList, statusLabels } from "@/data/campsiteData";

// Hari pada mini-kalender "Ketersediaan Pekan Ini" (sesuai Figma, Okt 2025)
const weekDays = ["Sen 20", "Sel 21", "Rab 22", "Kam 23", "Jum 24", "Sab 25", "Min 26"];

const statusBadge = {
  available: "bg-emerald-500 text-white",
  booked: "bg-rose-500 text-white",
  pending: "bg-amber-500 text-white",
  maintenance: "bg-gray-500 text-white",
};

/**
 * Panel kanan (Aside) halaman Reservasi:
 * detail kavling terpilih, add-on, dan ringkasan estimasi biaya.
 */
export default function BookingSidebar({ selectedKavling: kav, checkIn, checkOut, selectedAddOns, onToggleAddOn }) {
  const router = useRouter();
  if (!kav) return null;

  const isBookable = kav.status === "available" && kav.price != null;
  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + a.price, 0);
  const total = (kav.price ?? 0) + addOnsTotal;

  const handleProceed = () => {
    const addons = selectedAddOns.map((a) => a.id).join(",");
    router.push(`/cek-reservasi?kavling=${kav.id}&checkin=${checkIn}&checkout=${checkOut}&addons=${addons}`);
  };

  return (
    <aside className="bg-white rounded-3xl border border-gray-200 shadow-card overflow-hidden lg:sticky lg:top-28">
      {/* Foto kavling + badge */}
      <div className="relative h-52 w-full bg-gray-100">
        <Image src={kav.image} alt={kav.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 400px" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${statusBadge[kav.status]}`}>
            {statusLabels[kav.status]}
          </span>
          {kav.badge && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-camp-amber text-white">{kav.badge}</span>
          )}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Judul & harga */}
        <div>
          <p className="font-heading font-extrabold text-2xl text-camp-forest">Kavling #{kav.number}</p>
          {kav.sector && (
            <p className="text-[11px] font-bold tracking-widest text-camp-green mt-1">{kav.sector}</p>
          )}
          <p className="text-sm font-semibold text-gray-700 mt-0.5">{kav.name}</p>
          {kav.price != null ? (
            <p className="mt-3">
              <span className="font-heading font-black text-2xl text-camp-forest">{formatRupiah(kav.price)}</span>
              <span className="text-xs text-gray-500"> / malam</span>
            </p>
          ) : (
            <p className="mt-3 text-sm text-gray-500">{kav.note}</p>
          )}
        </div>

        {/* Kapasitas & luas tapak */}
        {(kav.capacity || kav.plotSize) && (
          <div className="flex flex-wrap gap-2 text-xs">
            {kav.capacity && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-camp-gray border border-camp-border text-gray-700">
                <Users className="w-3.5 h-3.5 text-camp-green" /> {kav.capacity}
              </span>
            )}
            {kav.plotSize && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-camp-gray border border-camp-border text-gray-700">
                <Maximize2 className="w-3.5 h-3.5 text-camp-green" /> Luas Tapak: {kav.plotSize}
              </span>
            )}
          </div>
        )}

        {/* Keunggulan (hanya jika datanya tersedia di desain) */}
        {kav.highlights && (
          <div className="pt-4 border-t border-gray-100">
            <p className="text-xs font-bold text-gray-500 tracking-wider mb-2">KEUNGGULAN KAVLING INI:</p>
            <ul className="grid grid-cols-2 gap-2 text-xs text-gray-700">
              {kav.highlights.map((h) => (
                <li key={h} className="flex items-start gap-1.5">
                  <Check className="w-3.5 h-3.5 text-camp-mint shrink-0 mt-0.5" /> {h}
                </li>
              ))}
            </ul>
            {kav.accessNote && (
              <p className="mt-3 text-[11px] text-camp-green bg-camp-mint-light/60 p-2.5 rounded-xl flex items-start gap-1.5">
                <Car className="w-3.5 h-3.5 shrink-0" /> {kav.accessNote}
              </p>
            )}
          </div>
        )}

        {/* Ketersediaan pekan ini */}
        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between text-xs mb-2">
            <span className="font-bold text-gray-500 tracking-wider">KETERSEDIAAN PEKAN INI:</span>
            <span className="text-gray-500">Okt 2025</span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {weekDays.map((d) => {
              const [day, date] = d.split(" ");
              const active = date === "24";
              return (
                <div
                  key={d}
                  className={`py-1.5 rounded-lg border ${
                    active ? "bg-camp-forest text-white border-camp-forest" : "bg-camp-gray border-camp-border text-gray-700"
                  }`}
                >
                  <span className="block text-[9px] uppercase opacity-80">{day}</span>
                  <span className="text-xs font-bold">{date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add-ons */}
        <div className="pt-4 border-t border-gray-100 space-y-2">
          <p className="text-xs font-bold text-gray-500 tracking-wider">TAMBAHAN OPSIONAL (ADD-ONS):</p>
          {addOnsList.map((addon) => {
            const checked = selectedAddOns.some((a) => a.id === addon.id);
            return (
              <button
                type="button"
                key={addon.id}
                onClick={() => onToggleAddOn(addon)}
                className={`w-full text-left p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                  checked ? "bg-emerald-50/80 border-camp-green" : "bg-white border-gray-200 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border ${
                      checked ? "bg-camp-green border-camp-green text-white" : "border-gray-300"
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-camp-forest">{addon.name}</span>
                    <span className="block text-[11px] text-gray-500">{addon.description}</span>
                  </span>
                </span>
                <span className="text-xs font-bold text-camp-forest whitespace-nowrap">+{formatRupiah(addon.price)}</span>
              </button>
            );
          })}
        </div>

        {/* Ringkasan biaya */}
        {kav.price != null && (
          <div className="bg-camp-gray rounded-2xl p-4 border border-camp-border space-y-2 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Kavling #{kav.number} (1 Malam)</span>
              <span className="font-semibold text-camp-forest">{formatRupiah(kav.price)}</span>
            </div>
            {selectedAddOns.map((a) => (
              <div key={a.id} className="flex justify-between text-gray-600">
                <span>Add-on: {a.name.replace("Paket ", "").replace(" Kering", "")}</span>
                <span className="font-semibold text-camp-forest">{formatRupiah(a.price)}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-camp-border flex justify-between items-center">
              <span className="font-bold text-gray-700">Total Estimasi</span>
              <span className="font-heading font-black text-lg text-camp-forest">{formatRupiah(total)}</span>
            </div>
          </div>
        )}

        {/* CTA */}
        <div>
          <button
            type="button"
            onClick={handleProceed}
            disabled={!isBookable}
            className={`w-full py-3.5 rounded-xl font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              isBookable
                ? "bg-camp-green hover:bg-camp-green-hover text-white active:scale-98"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isBookable ? "Lanjutkan ke Booking Kavling Ini" : "Kavling Tidak Tersedia"}
            {isBookable && <ArrowRight className="w-4 h-4" />}
          </button>
          <p className="text-[11px] text-gray-500 mt-2 flex items-start gap-1.5">
            <Lock className="w-3.5 h-3.5 shrink-0 mt-px" />
            Kavling ini otomatis dikunci selama 15 menit saat Anda melanjutkan ke formulir booking.
          </p>
        </div>
      </div>
    </aside>
  );
}
