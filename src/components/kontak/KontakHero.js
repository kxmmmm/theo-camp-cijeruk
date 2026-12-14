import {ShieldCheck, Navigation, CheckCircle2 } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";

export default function KontakHero() {
  const statusChips = [
    {
      label: "PIKET SIAGA",
      value: "Ranger Standby 24/7",
      icon: ShieldCheck,
    },
    {
      label: "KONDISI LAPANGAN",
      value: "Jalur Cipelang Update",
      icon: Navigation,
    },
    {
      label: "KEAMANAN AKUN",
      value: "WhatsApp Verified",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative bg-camp-gray-light border-b border-camp-border overflow-hidden">
      {/* Subtle radial ambient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-6">
        
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={[{ name: "Kontak WhatsApp Resmi" }]} />

        {/* Headline & Subtitle */}
        <div className="max-w-3xl space-y-3">
          <span className="text-xs font-bold tracking-widest text-camp-green uppercase block">
            KANAL KOMUNIKASI TERPADU
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-camp-forest tracking-tight leading-tight">
            Hubungi Layanan & Ranger Theo Camp via WhatsApp
          </h1>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Konsultasikan reservasi kavling, update kondisi cuaca Gunung Salak real-time, panduan rute jalan, hingga bantuan darurat 24 jam dengan tim ranger kami.
          </p>
        </div>

        {/* 4 Quick Status Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
          {statusChips.map((chip) => {
            const Icon = chip.icon;
            return (
              <div
                key={chip.label}
                className="bg-white rounded-2xl border border-camp-border p-4 shadow-xs"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <Icon className="w-3.5 h-3.5 text-camp-green shrink-0" />
                  <span>{chip.label}</span>
                </div>
                <p className="font-heading font-extrabold text-sm sm:text-base text-camp-forest mt-1">
                  {chip.value}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
