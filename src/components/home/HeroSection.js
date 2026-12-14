"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Map,
  Satellite,
  Users,
  Tent,
  Calendar,
  Search,
  Leaf,
  Navigation,
} from "lucide-react";

export default function HeroSection() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("2025-05-10");
  const [checkOut, setCheckOut] = useState("2025-05-11");
  const [guests, setGuests] = useState("4 Dewasa (Family)");
  const [kavlingType, setKavlingType] = useState("Semua Kavling (1-8)");

  const handleSearch = (e) => {
    e.preventDefault();
    router.push(
      `/reservasi?checkin=${checkIn}&checkout=${checkOut}&type=${encodeURIComponent(
        kavlingType
      )}`
    );
  };

  return (
    <section className="relative pt-4 pb-14 md:pt-7 md:pb-16 bg-gradient-to-br from-emerald-50/30 via-white to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] gap-8 lg:gap-10 items-center">
          {/* Left Column: Headline, Description, CTAs & Rating */}
          <div className="text-left">
            <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] text-camp-forest tracking-tight leading-[1.12]">
              Rasakan Keheningan Alam
              <br />
              di Kaki Gunung Salak,
              <br />
              <span className="text-camp-green">Cipelang - Bogor</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-[16.5px] text-gray-600 max-w-xl leading-relaxed">
              Campsite asri privat berlatar hutan pinus berkabut dan gemercik
              aliran sungai jernih. Dilengkapi akses mobil mudah, kavling
              bertingkat, campervan pitch luas, dan fasilitas sanitasi air
              hangat 24 jam.
            </p>

            {/* CTAs + Rating Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                href="/reservasi"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-camp-forest hover:bg-camp-dark text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
              >
                <Map className="w-4 h-4 shrink-0" />
                <span>Jelajahi Kavling</span>
              </Link>

              <Link
                href="/fasilitas"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-white hover:bg-gray-50 text-camp-forest border border-camp-forest/80 text-sm font-semibold transition-all duration-200 active:scale-[0.98]"
              >
                <Satellite className="w-4 h-4 shrink-0" />
                <span>Lihat Peta Campsite</span>
              </Link>

              {/* Vertical Divider */}
              <div className="hidden sm:block h-9 w-px bg-gray-200 mx-1" />

              {/* Rating Badge */}
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200/80 flex items-center justify-center shrink-0">
                  <span className="text-[11px] font-extrabold text-camp-green tracking-tight">
                    TC 4.9
                  </span>
                </div>
                <div className="text-left leading-tight">
                  <span className="block text-sm font-bold text-gray-900">
                    Rating 4.9/5
                  </span>
                  <span className="block text-xs text-gray-500">
                    180+ Ulasan Camper
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Floating Badges */}
          <div className="relative mt-4 lg:mt-0">
            {/* Floating Top-Left Badge */}
            <div className="absolute -top-3 -left-2 sm:-left-6 z-20 bg-white rounded-2xl px-3.5 py-2.5 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08)] border border-gray-100 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-camp-green flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="leading-tight">
                <span className="block text-xs font-bold text-camp-forest">
                  Udara Sejuk Alami
                </span>
                <span className="block text-[11px] text-gray-500">
                  Bebas Polusi Kota
                </span>
              </div>
            </div>

            {/* Main Photo Card */}
            <div className="relative w-full h-[280px] sm:h-[340px] lg:h-[360px] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl border border-gray-200/60 group">
              <Image
                src="/images/gallery-tenda-rapi.jpg"
                alt="Pemandangan Asri Theo Camp Cijeruk Kaki Gunung Salak"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

              {/* Floating Bottom Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 sm:p-3.5 shadow-lg border border-white/80 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-camp-green flex items-center justify-center shrink-0">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="text-xs sm:text-sm font-bold text-camp-forest truncate">
                      Gerbang Masuk Cipelang
                    </p>
                    <p className="text-[11px] text-gray-500 truncate mt-0.5">
                      25 Mnt dari Gerbang Tol Caringin / Bocimi
                    </p>
                  </div>
                </div>
                <span className="shrink-0 bg-emerald-200/80 text-emerald-950 font-semibold text-xs px-3 py-1.5 rounded-lg">
                  Akses Lancar
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING INTERACTIVE BOOKING BAR */}
        <div className="mt-10 lg:mt-12 bg-white rounded-2xl p-4 sm:p-5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-200/80">
          <form
            onSubmit={handleSearch}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] gap-4 items-end"
          >
            {/* Check-In */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wider text-gray-500 uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-camp-green" />
                Tanggal Check-In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-100/80 border border-gray-200/70 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-camp-green"
              />
            </div>

            {/* Check-Out */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wider text-gray-500 uppercase flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-camp-green" />
                Tanggal Check-Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-100/80 border border-gray-200/70 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-camp-green"
              />
            </div>

            {/* Pengunjung */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wider text-gray-500 uppercase flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-camp-green" />
                Pengunjung
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-100/80 border border-gray-200/70 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-camp-green cursor-pointer"
              >
                <option value="2 Dewasa">2 Dewasa (Couple)</option>
                <option value="4 Dewasa (Family)">4 Dewasa (Family)</option>
                <option value="6-8 Orang (Grup)">6-8 Orang (Grup)</option>
                <option value="1 Mobil (Campervan)">1 Mobil (Campervan)</option>
              </select>
            </div>

            {/* Tipe Kavling */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold tracking-wider text-gray-500 uppercase flex items-center gap-1.5">
                <Tent className="w-3.5 h-3.5 text-camp-green" />
                Tipe Kavling
              </label>
              <select
                value={kavlingType}
                onChange={(e) => setKavlingType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-gray-100/80 border border-gray-200/70 rounded-xl text-sm font-semibold text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-camp-green cursor-pointer"
              >
                <option value="Semua Kavling (1-8)">Semua Kavling (1-8)</option>
                <option value="Safari Riverside">Tenda Safari Riverside</option>
                <option value="Dome Family">Tenda Dome Family</option>
                <option value="Campervan Pitch">Campervan Pitch Meadow</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="sm:col-span-2 lg:col-span-1">
              <button
                type="submit"
                className="w-full lg:w-auto h-[44px] px-6 rounded-xl bg-[#662D0C] hover:bg-[#522308] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.98]"
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>Cari Ketersediaan</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
