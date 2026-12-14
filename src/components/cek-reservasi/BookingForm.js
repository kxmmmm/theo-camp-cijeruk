"use client";

import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  MapPin,
  Users,
  Car,
  FileText,
  Sparkles,
  Check,
  CreditCard,
  QrCode,
  ShieldCheck,
  Flame,
  UtensilsCrossed,
  Bed,
  CheckCircle2,
} from "lucide-react";
import { formatRupiah } from "@/lib/formatters";

export const defaultAddOns = [
  {
    id: "addon-kayu-bakar",
    name: "Paket Kayu Bakar Pinus Kering & Minyak Pemantik",
    badge: "Populer",
    description: "1 Ikat kayu pinus kadar air rendah + korek api aman dan bata arang tahan 4 jam.",
    price: 50000,
    unit: "Ikat",
    icon: Flame,
    defaultSelected: true,
  },
  {
    id: "addon-alat-masak",
    name: "Set Alat Masak Portable & Gas Kaleng",
    badge: "Praktis",
    description: "Kompor windproof, nesting pan aluminium 3 layer, dan 1 kaleng hi-cook 230g.",
    price: 85000,
    unit: "Per Set / Malam",
    icon: UtensilsCrossed,
    defaultSelected: false,
  },
  {
    id: "addon-sleeping-bag",
    name: "Extra Sleeping Bag Hangat Polar Bulu",
    badge: "Hangat",
    description: "Tahan suhu 15°C, dicuci higienis standar laundry Theo Camp.",
    price: 25000,
    unit: "Per Pcs",
    icon: Bed,
    defaultSelected: false,
  },
  {
    id: "addon-nasi-liwet",
    name: "Sarapan Khas Nasi Liwet Sunda Kastrol",
    badge: "Khas Cipelang",
    description: "Lengkap ikan teri asin medan, tempe mendoan, lalapan Cipelang & sambal terasi pagi.",
    price: 35000,
    unit: "Per Porsi",
    icon: Sparkles,
    defaultSelected: false,
  },
];

export default function BookingForm({
  formData,
  setFormData,
  selectedAddOns,
  setSelectedAddOns,
  paymentScheme,
  setPaymentScheme,
  paymentMethod,
  setPaymentMethod,
  totalAmount,
}) {
  const toggleAddOn = (addon) => {
    if (selectedAddOns.some((a) => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  return (
    <div className="space-y-8">
      
      {/* SECTION 1: DATA DIRI PEMESAN UTAMA */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-camp-forest text-white font-heading font-black text-sm flex items-center justify-center">
            1
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-lg text-camp-forest">
              Data Diri Pemesan Utama
            </h2>
            <p className="text-xs text-gray-500">
              E-tiket dan konfirmasi akses gerbang masuk akan dikirim ke kontak ini.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Nama Lengkap */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Nama Lengkap Sesuai KTP / Paspor <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Contoh: Bima Arya Nugraha"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
                required
              />
            </div>
          </div>

          {/* WhatsApp */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Nomor WhatsApp Aktif <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                placeholder="+62 813-8821-9042"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
                required
              />
            </div>
            <span className="text-[11px] text-emerald-700 font-medium mt-1 inline-block">
              ✓ Terhubung otomatis notifikasi ranger
            </span>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Alamat Email Aktif <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="bima.campbogor@gmail.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
                required
              />
            </div>
          </div>

          {/* Domisili */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Kota Asal Domisili <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Contoh: Jakarta Selatan, DKI Jakarta"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
                required
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: DATA PENGUNJUNG & KENDARAAN */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-camp-forest text-white font-heading font-black text-sm flex items-center justify-center">
            2
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-lg text-camp-forest">
              Data Pengunjung & Kendaraan
            </h2>
            <p className="text-xs text-gray-500">
              Akses pintu gerbang & slot area parkir (kotak merah & akses mobil).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Tamu Dewasa */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Tamu Dewasa (Kapasitas Maks. 4)
            </label>
            <select
              value={formData.adults}
              onChange={(e) => setFormData({ ...formData, adults: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green cursor-pointer"
            >
              <option value="1">1 Orang Dewasa</option>
              <option value="2">2 Orang Dewasa</option>
              <option value="3">3 Orang Dewasa</option>
              <option value="4">4 Orang Dewasa (Maks)</option>
            </select>
          </div>

          {/* Tamu Anak */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Tamu Anak (&lt; 10 Th)
            </label>
            <select
              value={formData.children}
              onChange={(e) => setFormData({ ...formData, children: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green cursor-pointer"
            >
              <option value="0">0 Anak</option>
              <option value="1">1 Anak</option>
              <option value="2">2 Anak</option>
              <option value="3">3 Anak</option>
            </select>
          </div>

          {/* Nomor Plat Kendaraan */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Nomor Plat Mobil / Motor (Pintu Masuk & Parkir Area)
            </label>
            <p className="text-[11px] text-gray-500 mb-2">
              Validasi pembukaan portal otomatis dan reservasi 1 kavling parkir mobil.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select
                value={formData.vehicleType}
                onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                className="bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-camp-forest focus:outline-none focus:border-camp-green cursor-pointer"
              >
                <option value="SUV">Mobil (SUV)</option>
                <option value="MPV">Mobil (MPV / Sedan)</option>
                <option value="Campervan">Campervan / 4x4</option>
                <option value="Motor">Sepeda Motor</option>
              </select>

              <div className="sm:col-span-2 relative">
                <Car className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={formData.plateNumber}
                  onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value.toUpperCase() })}
                  placeholder="Contoh: B 1984 VKA"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-mono font-bold text-camp-forest uppercase focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Catatan Khusus */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1.5">
              Catatan Khusus untuk Ranger Cijeruk (Opsional)
            </label>
            <textarea
              rows={3}
              value={formData.specialNotes}
              onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
              placeholder="Contoh: Estimasi tiba pukul 16:30 menjelang sunset, butuh colokan kabel roll tambahan..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs sm:text-sm text-camp-forest placeholder:text-gray-400 focus:outline-none focus:border-camp-green focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: FASILITAS TAMBAHAN (ADD-ONS) */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-camp-forest text-white font-heading font-black text-sm flex items-center justify-center">
            3
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-lg text-camp-forest">
              Fasilitas Tambahan (Add-ons)
            </h2>
            <p className="text-xs text-gray-500">
              Lengkapi kenyamanan malam berkemah di kaki Gunung Salak.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {defaultAddOns.map((addon) => {
            const isSelected = selectedAddOns.some((a) => a.id === addon.id);
            const Icon = addon.icon;

            return (
              <div
                key={addon.id}
                onClick={() => toggleAddOn(addon)}
                className={`cursor-pointer rounded-2xl p-4 border transition-all flex flex-col justify-between ${
                  isSelected
                    ? "bg-emerald-50/80 border-camp-green ring-1 ring-camp-green/40 shadow-xs"
                    : "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider bg-emerald-100 text-camp-green">
                      {addon.badge}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                        isSelected
                          ? "bg-camp-green border-camp-green text-white"
                          : "border-gray-300 bg-white"
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-camp-forest leading-snug">
                    {addon.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    {addon.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="font-heading font-black text-sm text-camp-forest">
                    +{formatRupiah(addon.price)}
                  </span>
                  <span className="text-[11px] font-semibold text-gray-500">
                    {addon.unit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: SKEMA & METODE PEMBAYARAN */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
          <div className="w-8 h-8 rounded-lg bg-camp-forest text-white font-heading font-black text-sm flex items-center justify-center">
            4
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-lg text-camp-forest">
              Skema & Metode Pembayaran
            </h2>
            <p className="text-xs text-gray-500">
              Pilih kemudahan pembayaran uang muka (DP) atau pelunasan instan.
            </p>
          </div>
        </div>

        {/* 1. Pilihan Skema Pembayaran (DP 50% vs Lunas 100%) */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
            Pilihan Skema Pembayaran
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* DP 50% */}
            <div
              onClick={() => setPaymentScheme("dp")}
              className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                paymentScheme === "dp"
                  ? "bg-emerald-50/90 border-camp-green ring-2 ring-camp-green/30 shadow-xs"
                  : "bg-white border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 uppercase tracking-wider">
                  PALING FAVORIT
                </span>
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentScheme === "dp" ? "border-camp-green" : "border-gray-300"
                  }`}
                >
                  {paymentScheme === "dp" && <span className="w-2 h-2 rounded-full bg-camp-green" />}
                </span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-camp-forest">
                Bayar DP 50% Sekarang
              </h4>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Hanya bayar {formatRupiah(Math.round(totalAmount / 2))} hari ini. Sisa {formatRupiah(Math.round(totalAmount / 2))} dapat dilunasi saat check-in di pos Ranger.
              </p>
            </div>

            {/* Lunas 100% */}
            <div
              onClick={() => setPaymentScheme("full")}
              className={`cursor-pointer rounded-2xl p-4 border transition-all ${
                paymentScheme === "full"
                  ? "bg-emerald-50/90 border-camp-green ring-2 ring-camp-green/30 shadow-xs"
                  : "bg-white border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-camp-green uppercase tracking-wider">
                  BEBAS RIBET
                </span>
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentScheme === "full" ? "border-camp-green" : "border-gray-300"
                  }`}
                >
                  {paymentScheme === "full" && <span className="w-2 h-2 rounded-full bg-camp-green" />}
                </span>
              </div>
              <h4 className="font-heading font-extrabold text-base text-camp-forest">
                Bayar Lunas 100%
              </h4>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Total pembayaran {formatRupiah(totalAmount)}. Tiba di Theo Camp tinggal langsung masuk kavling tanpa repot transaksi lagi.
              </p>
            </div>
          </div>
        </div>

        {/* 2. Pilihan Metode Pembayaran (QRIS Instant vs Transfer VA) */}
        <div className="pt-2">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
            Pilihan Metode Bayar
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <button
              type="button"
              onClick={() => setPaymentMethod("qris")}
              className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                paymentMethod === "qris"
                  ? "bg-camp-forest text-white border-camp-forest shadow-xs"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <QrCode className="w-4 h-4 text-camp-mint" />
                <span className="text-xs font-bold">QRIS Instant</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                paymentMethod === "qris" ? "bg-emerald-900 text-emerald-300" : "bg-emerald-100 text-camp-green"
              }`}>
                Rekomendasi
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPaymentMethod("va")}
              className={`cursor-pointer p-3.5 rounded-xl border flex items-center justify-between text-left transition-all ${
                paymentMethod === "va"
                  ? "bg-camp-forest text-white border-camp-forest shadow-xs"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold">Transfer Virtual Account (VA)</span>
              </div>
            </button>
          </div>

          {/* QRIS Explanation Card */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold tracking-widest text-camp-green uppercase">
                QRIS DINAMIS
              </span>
              <span className="text-xs font-bold text-gray-500">
                Otomatis Terverifikasi
              </span>
            </div>

            <h4 className="font-heading font-extrabold text-sm sm:text-base text-camp-forest">
              Pembayaran Sekali Pindai Otomatis Terverifikasi
            </h4>

            <p className="text-xs text-gray-600 leading-relaxed">
              Mendukung semua m-Banking (BCA Mobile, Livin&apos; Mandiri, BRImo, BNI) serta Dompet Digital (GoPay, OVO, DANA, ShopeePay). Tiket langsung terbit tanpa upload bukti transfer manual.
            </p>

            {/* Badges for Supported Apps */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-semibold text-gray-600">
              <span className="px-2.5 py-1 rounded-md bg-white border border-gray-200 shadow-2xs">BCA Mobile</span>
              <span className="px-2.5 py-1 rounded-md bg-white border border-gray-200 shadow-2xs">Livin&apos; Mandiri</span>
              <span className="px-2.5 py-1 rounded-md bg-white border border-gray-200 shadow-2xs">GoPay</span>
              <span className="px-2.5 py-1 rounded-md bg-white border border-gray-200 shadow-2xs">ShopeePay</span>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
