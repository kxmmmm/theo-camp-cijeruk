"use client";

import Image from "next/image";
import {
  Calendar,
  Clock,
  Waves,
  ShowerHead,
  Car,
  Zap,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { formatRupiah } from "@/lib/formatters";

export default function BookingSummarySidebar({
  selectedKavling,
  selectedAddOns,
  paymentScheme,
  onProceedToPayment,
}) {
  // Base price
  const kavlingPrice = selectedKavling?.price || 650000;
  const addOnsTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const cleaningFee = 20000; // Biaya Kebersihan & Sanitasi per Figma
  const totalBill = kavlingPrice + addOnsTotal + cleaningFee;

  const amountToPayToday = paymentScheme === "dp" ? Math.round(totalBill / 2) : totalBill;
  const remainingAtLocation = paymentScheme === "dp" ? totalBill - amountToPayToday : 0;

  return (
    <aside className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden sticky top-24 space-y-6 p-6 sm:p-7">
      
      {/* Header Info */}
      <div className="space-y-3 pb-5 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-camp-green uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Terkonfirmasi Tersedia
          </span>
          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200/60">
            SUITE TEPI SUNGAI
          </span>
        </div>

        <div>
          <h3 className="font-heading font-extrabold text-xl text-camp-forest leading-tight">
            Kavling #{selectedKavling?.number || "08"} (Riverside)
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Theo Camp Cijeruk • Pitch 08 • Kaki Gunung Salak, Cipelang, Bogor
          </p>
        </div>
      </div>

      {/* Check-in & Check-out Date Matrix */}
      <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 text-xs">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-gray-400 tracking-wider uppercase block">
            CHECK-IN
          </span>
          <p className="font-heading font-bold text-xs sm:text-sm text-camp-forest">
            Jumat, 24 Okt 2025
          </p>
          <span className="text-[11px] text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3 text-camp-green" /> Mulai 14:00 WIB
          </span>
        </div>

        <div className="space-y-1 border-l border-gray-200 pl-3">
          <span className="text-[10px] font-mono font-bold text-gray-400 tracking-wider uppercase block">
            CHECK-OUT
          </span>
          <p className="font-heading font-bold text-xs sm:text-sm text-camp-forest">
            Sabtu, 25 Okt 2025
          </p>
          <span className="text-[11px] text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3 text-camp-green" /> Maks. 12:00 WIB
          </span>
        </div>
      </div>

      {/* 4 Feature Badges */}
      <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-700 font-medium">
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-sky-50/60 text-sky-900 border border-sky-100">
          <Waves className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
          <span className="truncate">Dekat Suara Sungai</span>
        </div>
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-emerald-50/60 text-emerald-900 border border-emerald-100">
          <ShowerHead className="w-3.5 h-3.5 text-camp-green shrink-0" />
          <span className="truncate">10m ke Toilet Sanitasi</span>
        </div>
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-gray-100 text-gray-800">
          <Car className="w-3.5 h-3.5 text-gray-600 shrink-0" />
          <span className="truncate">1 Slot Parkir Mobil</span>
        </div>
        <div className="flex items-center gap-1.5 p-2 rounded-xl bg-amber-50/60 text-amber-900 border border-amber-100">
          <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span className="truncate">Colokan Listrik 220V</span>
        </div>
      </div>

      {/* Rincian Biaya (Price Breakdown) */}
      <div className="space-y-2.5 pt-4 border-t border-gray-100 text-xs text-gray-600">
        <div className="flex justify-between">
          <span>Sewa Kavling #08 Riverside (1 Malam)</span>
          <span className="font-semibold text-camp-forest">{formatRupiah(kavlingPrice)}</span>
        </div>

        {selectedAddOns.map((item) => (
          <div key={item.id} className="flex justify-between text-gray-600">
            <span className="truncate pr-2">Add-on: {item.name}</span>
            <span className="font-semibold text-camp-forest shrink-0">+{formatRupiah(item.price)}</span>
          </div>
        ))}

        <div className="flex justify-between">
          <span>Biaya Kebersihan & Sanitasi</span>
          <span className="font-semibold text-camp-forest">{formatRupiah(cleaningFee)}</span>
        </div>

        <div className="flex justify-between items-center text-emerald-700 font-semibold">
          <span>Biaya Layanan Gerbang & Parkir</span>
          <span className="px-2 py-0.5 rounded bg-emerald-100 text-camp-green text-[10px] font-bold">
            GRATIS
          </span>
        </div>

        <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-sm">
          <span className="font-bold text-gray-700">Total Nilai Tagihan</span>
          <span className="font-heading font-black text-base text-camp-forest">
            {formatRupiah(totalBill)}
          </span>
        </div>
      </div>

      {/* Jumlah Dibayar Hari Ini Box */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-camp-mint/10 to-teal-50 border border-emerald-300">
        <div className="flex justify-between items-start mb-1">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-camp-green">
              {paymentScheme === "dp" ? "JUMLAH DIBAYAR HARI INI (DP 50%)" : "TOTAL PEMBAYARAN LUNAS"}
            </span>
            {paymentScheme === "dp" && (
              <p className="text-[11px] text-gray-500 mt-0.5">
                Sisa {formatRupiah(remainingAtLocation)} dilunasi di lokasi
              </p>
            )}
          </div>
        </div>
        <p className="font-heading font-black text-2xl text-camp-forest mt-1">
          {formatRupiah(amountToPayToday)}
        </p>
      </div>

      {/* CTA Button */}
      <button
        type="button"
        onClick={onProceedToPayment}
        className="w-full py-4 rounded-2xl bg-camp-forest hover:bg-camp-green text-white font-heading font-extrabold text-sm tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer active:scale-98"
      >
        <span>Bayar & Dapatkan E-Tiket Sekarang</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* Guarantees & Notes */}
      <div className="space-y-2 text-[11px] text-gray-500 pt-2 border-t border-gray-100">
        <p className="flex items-start gap-1.5 leading-relaxed">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            <strong className="text-gray-700">Jaminan Cuaca & Reschedule:</strong> Gratis jadwal ulang 1x maksimal H-3 jika terjadi cuaca ekstrem di kawasan Cijeruk.
          </span>
        </p>
        <p className="text-[10px] text-gray-400 pl-5">
          Termasuk asuransi keselamatan kawasan hutan & standby ranger darurat 24 jam.
        </p>
      </div>

      {/* Need Help WhatsApp Callout */}
      <div className="bg-gray-50 rounded-2xl p-3 border border-gray-200 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <PhoneCall className="w-4 h-4 text-camp-green" />
          <span className="font-semibold text-gray-700">Butuh Bantuan Reservasi?</span>
        </div>
        <a
          href="https://wa.me/6281234567890?text=Halo%20Ranger%20Theo%20Camp,%20saya%20butuh%20bantuan%20reservasi"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-camp-green hover:underline flex items-center gap-1"
        >
          Chat WhatsApp
        </a>
      </div>

    </aside>
  );
}
