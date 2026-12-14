"use client";

import Image from "next/image";
import {
  Download,
  Share2,
  BookmarkCheck,
  CheckCircle2,
  Calendar,
  Clock,
  User,
  Users,
  Car,
  Zap,
  MapPin,
  QrCode,
  FileText,
  Printer,
  Copy,
  Check,
} from "lucide-react";
import { formatRupiah } from "@/lib/formatters";
import { useState } from "react";

export default function ETicketCard({ bookingData }) {
  const [copied, setCopied] = useState(false);

  const bookingCode = bookingData?.code || "#THEO-20251024-08";

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(bookingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsAppShare = () => {
    const text = `Halo, berikut E-Tiket Reservasi Theo Camp Cijeruk saya:%0AKode Booking: ${bookingCode}%0AKavling: #08 Riverside Premium Suite%0ACheck-in: Jumat, 24 Okt 2025`;
    window.open(`https://wa.me/?text=${text}`, "_blank");
  };

  return (
    <div className="space-y-6">
      
      {/* SUCCESS STATE HERO BANNER */}
      <div className="bg-gradient-to-r from-emerald-900 via-camp-forest to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-camp-mint border border-emerald-400/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Konfirmasi Resmi Terverifikasi
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              Reservasi Berhasil Dikonfirmasi!
            </h1>
            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              Kavling #{bookingData?.plotNumber || "08"} {bookingData?.kavlingName || "Riverside Premium Suite"} telah berhasil dikunci atas nama <strong className="text-white">{bookingData?.guestName || "Bima Arya Nugraha"}</strong>. Bukti reservasi serta link panduan berkemah telah otomatis dikirimkan ke WhatsApp & Email terdaftar.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={handlePrint}
              type="button"
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all backdrop-blur-xs active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Lembar</span>
            </button>
          </div>
        </div>
      </div>

      {/* OFFICIAL CAMPING PASS TICKET CARD */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden relative">
        
        {/* Pass Header */}
        <div className="bg-camp-forest text-white p-6 sm:p-8 border-b border-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white text-camp-forest flex items-center justify-center text-2xl font-black shadow-xs">
              🌲
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-300 font-bold block">
                OFFICIAL CAMPING PASS
              </span>
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight">
                Theo Camp Cijeruk
              </h2>
            </div>
          </div>

          <div className="bg-black/40 border border-emerald-500/40 rounded-2xl p-3 flex items-center justify-between sm:justify-start gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                Kode Reservasi
              </span>
              <span className="font-mono font-black text-base sm:text-lg text-camp-mint tracking-wider">
                {bookingCode}
              </span>
            </div>
            <button
              onClick={handleCopyCode}
              type="button"
              className="cursor-pointer p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 transition-colors"
              title="Salin Kode"
            >
              {copied ? <Check className="w-4 h-4 text-camp-mint" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Status Stripe */}
        <div className="bg-emerald-50 px-6 sm:px-8 py-3 border-b border-emerald-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-camp-green">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            DP 50% LUNAS (TERVERIFIKASI SISTEM)
          </span>
          <span className="text-gray-500">
            Tersimpan di Sistem Pusat Theo Camp
          </span>
        </div>

        {/* Pass Body Grid */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Kavling Highlight Title */}
          <div>
            <span className="text-[11px] font-mono font-bold tracking-widest text-camp-green uppercase">
              SEKTOR TERPILIH
            </span>
            <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-camp-forest">
              Kavling #{bookingData?.plotNumber || "08"} - {bookingData?.kavlingName || "Riverside Premium Suite"}
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Posisi Tepi Sungai Alami Kaki Salak • Akses Mobil Langsung • Privasi Maksimal
            </p>
          </div>

          {/* Matrix Detail */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200/80 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">NOMOR PLOT</span>
              <span className="font-heading font-black text-xl text-camp-forest">
                {bookingData?.plotNumber || "08"}
              </span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">CHECK-IN</span>
              <span className="font-bold text-camp-forest block">Jumat, 24 Okt 2025</span>
              <span className="text-[11px] text-gray-500">14.00 WIB</span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">CHECK-OUT</span>
              <span className="font-bold text-camp-forest block">Sabtu, 25 Okt 2025</span>
              <span className="text-[11px] text-gray-500">12.00 WIB</span>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block">NO. KENDARAAN</span>
              <span className="font-mono font-bold text-camp-forest text-sm block">
                {bookingData?.plateNumber || "B 1842 THE"}
              </span>
              <span className="text-[11px] text-gray-500">Slot Parkir Terpesan</span>
            </div>
          </div>

          {/* Guest and Kavling Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-700">
            <div className="p-3.5 rounded-xl border border-gray-100 bg-white">
              <span className="text-gray-400 font-semibold block mb-1">Nama Pemesan:</span>
              <p className="font-heading font-bold text-sm text-camp-forest">
                {bookingData?.guestName || "Bima Arya Nugraha"}
              </p>
              <span className="text-gray-500 text-[11px]">Kapasitas: 4 Tamu Dewasa</span>
            </div>

            <div className="p-3.5 rounded-xl border border-gray-100 bg-white">
              <span className="text-gray-400 font-semibold block mb-1">Fasilitas Kavling:</span>
              <p className="font-heading font-bold text-sm text-camp-forest">
                Listrik 220V, Lampu Area, Sumber Air
              </p>
              <span className="text-gray-500 text-[11px]">Akses Toilet: ~15 Meter</span>
            </div>
          </div>

          {/* QR CODE CHECK-IN SECTION */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50/50 to-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <span className="text-[11px] font-mono font-bold tracking-widest text-camp-green uppercase block">
                SCAN DI POS RANGER
              </span>
              <h4 className="font-heading font-extrabold text-base text-camp-forest">
                Tunjukkan QR Code saat tiba di gerbang Theo Camp
              </h4>
              <p className="text-xs text-gray-600 max-w-sm">
                Petugas ranger akan memindai QR code ini untuk verifikasi pembukaan portal otomatis dan penyerahan kunci tenda.
              </p>
            </div>

            <div className="shrink-0 bg-white p-3 rounded-2xl border-2 border-camp-forest shadow-md text-center">
              <div className="relative w-28 h-28 mx-auto">
                <Image
                  src="/images/qr-code.png"
                  alt="QR Code Check-in"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-mono text-[10px] font-bold text-gray-600 mt-1 block">
                VALID: 24 OKT 2025
              </span>
            </div>
          </div>

          {/* Rincian Pembayaran */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200/80 space-y-3 text-xs">
            <span className="font-mono font-bold text-[11px] text-gray-500 uppercase tracking-wider block">
              RINCIAN PEMBAYARAN
            </span>

            <div className="flex flex-wrap items-center justify-between gap-2 text-gray-700">
              <div>
                <span className="font-semibold text-emerald-800">
                  Telah Dibayar (DP 50%): <strong className="text-sm font-black">{formatRupiah(360000)}</strong>
                </span>
                <span className="mx-2 text-gray-400">•</span>
                <span className="font-semibold text-gray-600">
                  Sisa Pelunasan di Lokasi: <strong className="text-sm font-black">{formatRupiah(360000)}</strong>
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-gray-400 uppercase font-bold block">TOTAL TARIF SEWA</span>
                <span className="font-heading font-black text-base text-camp-forest">
                  {formatRupiah(720000)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-gray-500 pt-2 border-t border-gray-200">
              Sisa pembayaran dapat dilunasi tunai atau QRIS saat verifikasi check-in di pos ranger.
            </p>
          </div>

          {/* Ticket Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => alert("Mengunduh file E-Tiket PDF resmi Theo Camp Cijeruk...")}
              type="button"
              className="cursor-pointer py-3.5 px-4 rounded-xl bg-camp-forest hover:bg-camp-green text-white font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <Download className="w-4 h-4" />
              <span>Unduh E-Tiket PDF</span>
            </button>

            <button
              onClick={() => alert("E-Tiket berhasil ditambahkan ke Apple Wallet / Google Wallet!")}
              type="button"
              className="cursor-pointer py-3.5 px-4 rounded-xl bg-white hover:bg-gray-50 text-camp-forest border border-gray-300 font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <BookmarkCheck className="w-4 h-4 text-emerald-600" />
              <span>Simpan ke Wallet</span>
            </button>

            <button
              onClick={handleWhatsAppShare}
              type="button"
              className="cursor-pointer py-3.5 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-camp-green border border-emerald-200 font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Kirim ke WhatsApp</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
