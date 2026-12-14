import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Compass,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-camp-forest text-white border-t border-emerald-950/80 mt-auto">
      {/* Main Top Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Col 1: Brand Info & Location */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-white/10 p-1 border border-white/20">
                <Image
                  src="/images/logo.png"
                  alt="Logo Theo Camp"
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-lg text-white tracking-tight">
                  Theo Camp Cijeruk
                </h3>
                <p className="text-xs text-emerald-400 font-medium">
                  Kaki Gunung Salak • Bogor
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-gray-300">
              Destinasi perkemahan alami di lereng Gunung Salak dengan fasilitas terpadu untuk keluarga, campervan, dan komunitas alam bebas.
            </p>

            <div className="flex items-start gap-2 text-xs text-emerald-300 bg-emerald-950/60 p-3 rounded-xl border border-emerald-800/40">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>Desa Cipelang, Kec. Cijeruk, Kab. Bogor, Jawa Barat 16740</span>
            </div>
          </div>

          {/* Col 2: Peta & Panduan Cepat */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wide text-white uppercase flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              Peta & Panduan
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link
                  href="/reservasi"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-emerald-500">•</span>
                  Peta Kavling & Denah Site
                </Link>
              </li>
              <li>
                <Link
                  href="/fasilitas"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-emerald-500">•</span>
                  Fasilitas & Galeri Foto
                </Link>
              </li>
              <li>
                <Link
                  href="/cek-reservasi"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-emerald-500">•</span>
                  Cek Kode Booking & E-Tiket
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="text-emerald-500">•</span>
                  Tanya Jawab (FAQ) & Rute Jalan
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Layanan Darurat & Ranger */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wide text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Kontak & Ranger
            </h4>
            <div className="space-y-3 text-xs">
              <div className="bg-emerald-900/30 p-2.5 rounded-xl border border-emerald-800/40">
                <p className="text-gray-300 font-medium">Pos Ranger 24 Jam Siaga</p>
                <a
                  href={`https://wa.me/${siteConfig.rangerPhoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 font-bold inline-flex items-center gap-1 mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Ranger Darurat: {siteConfig.rangerPhone}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="space-y-1 text-gray-300">
                <p className="flex items-center gap-1.5">
                  <span className="text-gray-400">Admin Reservasi:</span>
                  <a
                    href={`https://wa.me/${siteConfig.adminPhoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-emerald-400 font-medium"
                  >
                    {siteConfig.adminPhone}
                  </a>
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="text-gray-400">Instagram:</span>
                  <span className="text-emerald-300">{siteConfig.instagram}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Col 4: Legalitas & Waktu Operasional */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-sm tracking-wide text-white uppercase flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              Waktu & Aturan
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="bg-emerald-950/80 p-3 rounded-xl border border-emerald-800/40 space-y-1">
                <p className="font-semibold text-white">Jadwal Check-in / Out:</p>
                <p className="text-emerald-300 font-mono">
                  Check-in : 14.00 WIB
                </p>
                <p className="text-emerald-300 font-mono">
                  Check-out: 12.00 WIB
                </p>
              </div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Kedatangan di atas jam 21.00 WIB mohon konfirmasi ke nomor Ranger agar dibantu penerangan lentera ke kavling.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright & Secondary Links */}
      <div className="border-t border-emerald-900/60 bg-camp-dark/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p className="text-center sm:text-left">
            © {siteConfig.year} {siteConfig.name}. Kaki Gunung Salak, Cipelang, Cijeruk, Bogor. Hak Cipta Dilindungi.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/reservasi" className="hover:text-emerald-300 transition-colors">
              Peta Kavling
            </Link>
            <Link href="/fasilitas" className="hover:text-emerald-300 transition-colors">
              SOP & Ketentuan
            </Link>
            <Link href="/kontak" className="hover:text-emerald-300 transition-colors">
              Pusat Bantuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
