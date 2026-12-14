import { MessageSquare, Clock, ShieldAlert, Compass, ArrowRight, Phone } from "lucide-react";
import Button from "@/components/common/Button";
import { buildWhatsAppLink } from "@/lib/formatters";

export default function WhatsAppChannels() {
  const channels = [
    {
      id: "booking",
      hours: "07:00 - 22:00 WIB",
      category: "Reservasi & Cek Slot",
      name: "Admin Booking: Kak Nita & Kak Rama",
      description:
        "Tanya ketersediaan kavling 1-8, penyesuaian paket glamping, sewa perlengkapan BBQ, & konfirmasi pembayaran resmi.",
      phoneDisplay: "+62 812-3456-7890",
      phoneRaw: "6281234567890",
      buttonText: "Chat Reservasi Sekarang",
      buttonVariant: "primary",
      badgeColor: "bg-emerald-100 text-camp-green",
      message: "Halo Kak Nita & Kak Rama, saya ingin menanyakan ketersediaan kavling di Theo Camp Cijeruk.",
    },
    {
      id: "ranger",
      hours: "24 Jam Nonstop",
      category: "Ranger Piket Lapangan",
      name: "Ranger Lapangan: Pak Dadang & Tim Cipelang",
      description:
        "Panduan navigasi jalan tanjakan mobil, penjemputan parkir, bantuan saat hujan/kabut lebat, & bantuan check-in larut malam.",
      phoneDisplay: "+62 812-9876-5432",
      phoneRaw: "6281298765432",
      buttonText: "Hubungi Ranger Lapangan",
      buttonVariant: "dark",
      badgeColor: "bg-blue-100 text-blue-800",
      message: "Halo Pak Dadang & Tim Ranger, saya sedang dalam perjalanan / butuh panduan rute ke Theo Camp.",
    },
    {
      id: "emergency",
      hours: "Siaga 24/7 Darurat",
      category: "Darurat & Evakuasi",
      name: "Tim Tanggap Bencana & Pos Cijeruk",
      description:
        "Pertolongan pertama (P3K), penanganan hipotermia/medis mendesak, towing mobil amblas, & evakuasi badai di lereng Gn. Salak.",
      phoneDisplay: "+62 811-2233-4455",
      phoneRaw: "6281122334455",
      buttonText: "Panggilan WhatsApp Darurat",
      buttonVariant: "amber",
      badgeColor: "bg-rose-100 text-rose-800",
      message: "DARURAT THEO CAMP: Mohon bantuan medis / evakuasi di lokasi.",
    },
  ];

  return (
    <section className="py-14 md:py-20 bg-white border-b border-camp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-camp-green uppercase block">
            DIREKTORI KONTAK KHUSUS
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Pilih Jalur WhatsApp Sesuai Kebutuhan
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Setiap tim bertugas pada pos spesifik guna memprioritaskan kenyamanan tenda, koordinasi rute mobil, dan keselamatan alam.
          </p>
        </div>

        {/* 3 Channel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {channels.map((ch) => (
            <div
              key={ch.id}
              className="bg-white rounded-3xl border border-camp-border p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Hours & Category */}
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider ${ch.badgeColor}`}>
                    {ch.category}
                  </span>
                  <span className="text-[11px] text-gray-400 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {ch.hours}
                  </span>
                </div>

                {/* Team Name & Description */}
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-camp-forest group-hover:text-camp-green transition-colors leading-snug">
                    {ch.name}
                  </h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    {ch.description}
                  </p>
                </div>
              </div>

              {/* Number and CTA */}
              <div className="mt-6 pt-5 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Nomor Hotline:</span>
                  <span className="font-mono font-bold text-camp-forest text-sm">
                    {ch.phoneDisplay}
                  </span>
                </div>

                <a
                  href={buildWhatsAppLink(ch.phoneRaw, ch.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-4 rounded-xl font-heading font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs active:scale-98 ${
                    ch.buttonVariant === "primary"
                      ? "bg-camp-green hover:bg-camp-green-hover text-white"
                      : ch.buttonVariant === "amber"
                      ? "bg-rose-600 hover:bg-rose-700 text-white"
                      : "bg-camp-forest hover:bg-camp-dark text-white"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{ch.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
