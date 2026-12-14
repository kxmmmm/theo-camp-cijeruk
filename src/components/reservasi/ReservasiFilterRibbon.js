"use client";

import { Calendar, Filter, CheckCircle2, Clock, Ban, Check, Sparkles } from "lucide-react";

export default function ReservasiFilterRibbon({
  checkIn,
  setCheckIn,
  checkOut,
  setCheckOut,
  selectedType,
  setSelectedType,
  onlyAvailable,
  setOnlyAvailable,
}) {
  const types = [
    { id: "all", label: "Semua" },
    { id: "Dome", label: "Tenda Dome" },
    { id: "Glamping", label: "Glamping" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-4 sm:p-5 mb-6 space-y-4">
      {/* Top Row: Date & Filter Tags */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Date Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-emerald-50/80 border border-emerald-200/80 rounded-xl px-3.5 py-2 text-xs font-semibold text-camp-forest">
            <Calendar className="w-4 h-4 text-camp-green" />
            <span className="text-gray-500 uppercase tracking-wider text-[10px] font-bold">Menginap:</span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent border-none text-camp-forest font-bold focus:outline-none text-xs cursor-pointer"
            />
            <span className="text-gray-400">s/d</span>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent border-none text-camp-forest font-bold focus:outline-none text-xs cursor-pointer"
            />
          </div>

          <div className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1.5 rounded-lg font-medium">
            1 Malam
          </div>
        </div>

        {/* Filter Type Pills */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedType(t.id)}
              type="button"
              className={`cursor-pointer px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedType === t.id
                  ? "bg-camp-forest text-white shadow-xs"
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {t.label}
            </button>
          ))}

          {/* Only Available Toggle */}
          <button
            onClick={() => setOnlyAvailable(!onlyAvailable)}
            type="button"
            className={`cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              onlyAvailable
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
            }`}
          >
            <div
              className={`w-3.5 h-3.5 rounded flex items-center justify-center text-[10px] ${
                onlyAvailable ? "bg-white text-emerald-600" : "border border-gray-400"
              }`}
            >
              {onlyAvailable && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <span>Hanya Tersedia</span>
          </button>
        </div>
      </div>

      {/* Bottom Row: Status Legend */}
      <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-gray-500 font-medium">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          <span>Status Kavling:</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs">
          <div className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
            <span className="font-semibold text-emerald-800">Available (Tersedia)</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-rose-200" />
            <span className="font-semibold text-rose-800">Fully Booked (Terisi)</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-700">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-amber-200" />
            <span className="font-semibold text-amber-800">Pending Payment</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-400" />
            <span>Unavailable (Perawatan)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
