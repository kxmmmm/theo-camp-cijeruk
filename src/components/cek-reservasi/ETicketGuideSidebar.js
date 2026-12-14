"use client";

import Image from "next/image";
import {
  MapPin,
  Navigation,
  PhoneCall,
  Clock,
  ShieldCheck,
  Compass,
  Sparkles,
  Flame,
  VolumeX,
  Trash2,
  ExternalLink,
} from "lucide-react";

export default function ETicketGuideSidebar() {
  const handleOpenMaps = () => {
    window.open(
      "https://maps.google.com/?q=Theo+Camp+Cijeruk+Bogor",
      "_blank"
    );
  };

  return (
    <aside className="space-y-6">
      
      {/* 1. LETAK KAVLING PADA PETA */}
      <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
        <div className="p-5 pb-3">
          <span className="text-[10px] font-mono font-bold tracking-widest text-camp-green uppercase block">
            DENAH KAVLING
          </span>
          <h3 className="font-heading font-extrabold text-base text-camp-forest">
            Letak Kavling Anda pada Peta Site Theo Camp
          </h3>
        </div>

        <div className="relative h-48 w-full bg-emerald-950 overflow-hidden">
          <Image
            src="/images/satellite-layout-preview.jpg"
            alt="Denah Tapak Kavling 08"
            fill
            className="object-cover opacity-90 hover:opacity-100 transition-opacity"
          />
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold bg-camp-forest text-camp-mint border border-emerald-500/40 shadow-xs">
            Kavling 8 Terpilih
          </div>
        </div>

        <div className="p-5 space-y-3 bg-white">
          <div>
            <h4 className="font-heading font-bold text-sm text-camp-forest">
              Plot #08: Kavling Riverside Anda
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Samping Akses Toilet & Tepi Aliran Sungai Alami
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-gray-600 pt-2 border-t border-gray-100">
            <div className="flex justify-between">
              <span className="text-gray-400">Ketinggian:</span>
              <span className="font-semibold text-camp-forest">780m DPL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Akses Parkir Mobil:</span>
              <span className="font-semibold text-camp-forest">Tepat di samping Kavling</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Jarak ke Toilet Bersih:</span>
              <span className="font-semibold text-camp-forest">~15 Meter</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PANDUAN RUTE & AKSES */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-camp-green mb-1.5">
            25 MENIT DARI TOL
          </span>
          <h3 className="font-heading font-extrabold text-base text-camp-forest">
            Navigasi Menuju Theo Camp Cijeruk
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            Kaki Gunung Salak, Desa Cipelang, Kecamatan Cijeruk, Kabupaten Bogor 16740 • Elevasi 780m DPL
          </p>
        </div>

        <div className="space-y-3 text-xs text-gray-700">
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Exit Tol Bocimi:</strong> Keluar di Gerbang Tol Caringin atau Cigombong, lanjutkan perjalanan sekitar 25 menit via Jalan Raya Cijeruk-Cipelang.
          </p>
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Aksesibilitas Kendaraan:</strong> Jalan aspal mulus dan beton. Aman dilalui kendaraan sedan, city car, SUV, campervan maupun sepeda motor.
          </p>
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Parkir Mobil:</strong> Mobil diparkir tepat di sisi batas kavling camping (One-car beside tent access).
          </p>
        </div>

        <button
          onClick={handleOpenMaps}
          type="button"
          className="cursor-pointer w-full py-3 rounded-xl bg-camp-forest hover:bg-camp-green text-white font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
        >
          <Navigation className="w-4 h-4 text-camp-mint" />
          <span>Buka Navigasi di Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </button>
      </div>

      {/* 3. POS RANGER THEO CAMP */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-camp-green uppercase block">
            POS REGISTRASI & GERBANG
          </span>
          <h3 className="font-heading font-extrabold text-base text-camp-forest">
            Bantuan Check-in & Kebutuhan Berkemah
          </h3>
        </div>

        <div className="space-y-2.5 text-xs text-gray-700">
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-200/70">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span>Buka 08.00 - 21.00 WIB</span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-camp-green text-[10px] font-bold">
              Buka Hari Ini
            </span>
          </div>

          <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-gray-500 uppercase block">
                DARURAT & KEAMANAN RANGER 24 JAM
              </span>
              <span className="font-heading font-extrabold text-sm text-camp-forest">
                +62 812-3456-7890
              </span>
            </div>
            <a
              href="https://wa.me/6281234567890?text=Halo%20Ranger%20Theo%20Camp"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-camp-forest hover:bg-camp-green text-white text-xs font-bold transition-colors"
            >
              Chat WA
            </a>
          </div>

          <p className="text-[11px] text-gray-500 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Sedia Kayu Bakar & Arang tambahan langsung di pos.</span>
          </p>
        </div>
      </div>

      {/* 4. SOP & TIPS BERKEMAH */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-xs space-y-4">
        <div>
          <span className="text-[10px] font-mono font-bold tracking-widest text-camp-green uppercase block">
            PANDUAN & TATA TERTIB
          </span>
          <h3 className="font-heading font-extrabold text-base text-camp-forest">
            SOP & Tips Berkemah
          </h3>
          <p className="text-xs text-gray-500">
            Demi kenyamanan & kelestarian alam bersama
          </p>
        </div>

        <div className="space-y-3 text-xs text-gray-700">
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Pakaian Hangat:</strong> Suhu udara malam hari berkisar antara 17°C - 19°C dengan kelembaban pegunungan. Siapkan jaket windbreaker dan sleeping bag tebal.
          </p>
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Alas Kaki Khusus:</strong> Gunakan sandal trekking atau sepatu anti-selip saat menikmati aliran bebatuan sungai di Kavling #08.
          </p>
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Jam Tenang (Quiet Hours):</strong> Mulai pukul 22.00 - 06.00 WIB dilarang menyalakan sound system portable atau membuat kebisingan keras guna menghormati istirahat camper lain.
          </p>
          <p className="leading-relaxed">
            <strong className="text-camp-forest">Zero Waste:</strong> Disediakan kantong pilah sampah organik dan anorganik. Mohon tidak membuang puntung rokok atau sampah ke sungai.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-gray-50 border border-gray-200 text-[11px] text-gray-500 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Semua camper dilindungi oleh Asuransi Keselamatan Kawasan Theo Camp Cijeruk.</span>
        </div>
      </div>

    </aside>
  );
}
