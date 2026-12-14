"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MessageSquare,
  Copy,
  Check,
  Send,
  Sparkles,
  Compass,
  Radio,
  Thermometer,
  ShieldCheck,
  Calendar,
  Users,
  Car,
} from "lucide-react";
import { siteConfig } from "@/data/navigation";

export default function MessageGenerator() {
  const [topic, setTopic] = useState("Booking Kavling");
  const [guestName, setGuestName] = useState("");
  const [date, setDate] = useState("");
  const [selectedKavling, setSelectedKavling] = useState("");
  const [partyDetails, setPartyDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const topics = [
    "Booking Kavling",
    "Tanya Rute Mobil",
    "Sewa BBQ / Kayu",
    "Reschedule",
  ];

  const displayGuest = guestName.trim() || "[Isi Nama Anda]";
  const displayDate = date || "[Pilih Tanggal]";
  const displayKavling = selectedKavling || "[Pilih Kavling]";
  const displayParty = partyDetails.trim() || "[Isi Jumlah Peserta & Kendaraan]";

  // Generate dynamic message based on topic
  const generateMessage = () => {
    if (topic === "Tanya Rute Mobil") {
      return `Halo Ranger Theo Camp Cijeruk!

Saya ${displayGuest} ingin menanyakan rute dan akses jalan:
- Rencana Kedatangan: ${displayDate}
- Kendaraan: ${displayParty}
- Menuju: ${displayKavling}

Mohon panduan kondisi jalur aspal dan lokasi gerbang masuk Cipelang saat ini. Terima kasih!`;
    }

    if (topic === "Sewa BBQ / Kayu") {
      return `Halo Kak Admin Theo Camp!

Saya ${displayGuest} ingin memesan tambahan alat kemah:
- Tanggal Booking: ${displayDate}
- Kavling: ${displayKavling}
- Kebutuhan: Paket Kayu Bakar Pinus Kering & Set BBQ Grill

Mohon konfirmasi ketersediaan alat dan total biaya tambahannya. Terima kasih!`;
    }

    if (topic === "Reschedule") {
      return `Halo Admin Theo Camp Cijeruk!

Saya ${displayGuest} ingin mengajukan jadwal ulang (reschedule) menginap:
- Kavling: ${displayKavling}
- Tanggal Baru yang Diajukan: ${displayDate}
- Peserta: ${displayParty}

Mohon arahan prosedur reschedule dan ketersediaan slotnya. Terima kasih!`;
    }

    // Default: Booking Kavling
    return `Halo Kak Admin Theo Camp Cijeruk!

Saya ingin menanyakan ketersediaan kavling camping:
- Nama: ${displayGuest}
- Tanggal: ${displayDate}
- Minat Kavling: ${displayKavling}
- Peserta/Kendaraan: ${displayParty}

Mohon info apakah slot masih available dan total biayanya. Terima kasih!`;
  };

  const currentMessage = generateMessage();

  const handleCopy = () => {
    navigator.clipboard?.writeText(currentMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendWA = () => {
    const encoded = encodeURIComponent(currentMessage);
    window.open(`https://wa.me/${siteConfig.rangerPhoneRaw}?text=${encoded}`, "_blank");
  };

  return (
    <section className="py-14 md:py-20 bg-camp-gray border-b border-camp-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold tracking-widest text-camp-green uppercase block">
            FAST-TRACK BOOKING
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Generator Format Pesan Otomatis
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Pilih kebutuhan Anda di bawah ini untuk membuat teks WhatsApp yang rapi dan terstruktur, mempercepat pengecekan data di sistem resepsionis.
          </p>
        </div>

        {/* 2-Column Grid: Left (Builder) / Right (Visual Context) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT 60%: INTERACTIVE BUILDER FORM */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-camp-border p-6 sm:p-8 shadow-xs space-y-6">
            
            {/* Topic Selector */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">
                Pilih Topik Konsultasi
              </label>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    className={`cursor-pointer px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      topic === t
                        ? "bg-camp-forest text-white shadow-xs"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Nama Pengunjung</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Contoh: Bima Arya Nugraha"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-semibold text-camp-forest placeholder:font-normal placeholder:text-gray-400 focus:outline-none focus:border-camp-green focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Rencana Tanggal Camping</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-semibold text-camp-forest focus:outline-none focus:border-camp-green focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Pilihan Zona / Kavling</label>
                <select
                  value={selectedKavling}
                  onChange={(e) => setSelectedKavling(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-semibold text-camp-forest focus:outline-none focus:border-camp-green cursor-pointer"
                >
                  <option value="">-- Pilih Zona / Kavling --</option>
                  <option value="Kavling 1 (Glamping Riverside - 4 Org)">Kavling 1 (Glamping Riverside - 4 Org)</option>
                  <option value="Kavling 2 (Pine Shade - 6 Org)">Kavling 2 (Pine Shade - 6 Org)</option>
                  <option value="Kavling 3 (Tenda Dome Riverside - 3 Org)">Kavling 3 (Tenda Dome Riverside - 3 Org)</option>
                  <option value="Kavling 5 (Glamping Tent Pine - 4 Org)">Kavling 5 (Glamping Tent Pine - 4 Org)</option>
                  <option value="Kavling 8 (Riverside Premium Suite)">Kavling 8 (Riverside Premium Suite)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Jumlah Peserta / Kendaraan</label>
                <input
                  type="text"
                  value={partyDetails}
                  onChange={(e) => setPartyDetails(e.target.value)}
                  placeholder="Contoh: 4 Orang, 1 Mobil SUV"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-2.5 font-semibold text-camp-forest placeholder:font-normal placeholder:text-gray-400 focus:outline-none focus:border-camp-green focus:bg-white"
                />
              </div>
            </div>

            {/* Message Preview Box */}
            <div className="bg-gray-50 rounded-2xl p-4 sm:p-5 border border-gray-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold tracking-widest text-camp-green uppercase">
                  PRATINJAU FORMAT PESAN
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-gray-300 hover:bg-gray-100 text-xs font-semibold text-gray-700 transition-colors shadow-2xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-camp-mint" />
                      <span className="text-camp-green font-bold">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-gray-500" />
                      <span>Salin Teks</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="font-sans text-xs text-camp-forest bg-white p-3.5 rounded-xl border border-gray-200 whitespace-pre-wrap leading-relaxed select-all">
                {currentMessage}
              </pre>

              <button
                type="button"
                onClick={handleSendWA}
                className="cursor-pointer w-full py-3.5 rounded-xl bg-camp-forest hover:bg-camp-green text-white font-heading font-extrabold text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
              >
                <Send className="w-4 h-4 text-camp-mint" />
                <span>Kirim via WhatsApp Langsung</span>
              </button>
            </div>

          </div>

          {/* RIGHT 40%: VISUAL CONTEXT & LIVE RADAR BOX */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visual Photo Card */}
            <div className="bg-white rounded-3xl border border-camp-border overflow-hidden shadow-xs">
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src="/images/kontak-atmosphere.jpg"
                  alt="Resepsionis & Camp Master"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-camp-forest/90 text-camp-mint border border-emerald-500/30 backdrop-blur-xs">
                    RESEPSIONIS & CAMP MASTER
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-600 text-white shadow-xs">
                    Sinyal Kuat 4G
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-heading font-bold text-lg leading-tight">
                    Dukungan Nyata di Lokasi Berkemah
                  </h3>
                  <p className="text-xs text-gray-200 mt-1 line-clamp-2">
                    Tim Theo Camp bukan sekadar nomor bot; kami beroperasi langsung di gerbang Cipelang untuk memastikan kedatangan Anda nyaman dari aspal hingga tanah perkemahan.
                  </p>
                </div>
              </div>

              {/* Live Radar Info Box */}
              <div className="p-5 sm:p-6 space-y-3.5 bg-white">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-gray-400 uppercase">
                    KONDISI LAPANGAN TERKINI
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <Radio className="w-3 h-3 text-camp-green animate-pulse" />
                    Live Radar
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Elevasi Basecamp</span>
                    <span className="font-heading font-black text-sm text-camp-forest">780 m MDPL</span>
                  </div>

                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Suhu Rata-rata</span>
                    <span className="font-heading font-black text-sm text-camp-forest">20°C - 23°C Sejuk</span>
                  </div>

                  <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Kapasitas Slot Hari Ini</span>
                    <span className="font-heading font-black text-sm text-amber-700">Tersisa 3 Kavling</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
