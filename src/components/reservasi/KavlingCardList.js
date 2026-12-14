"use client";

import { Users } from "lucide-react";
import { formatRupiah } from "@/lib/formatters";
import { statusLabels } from "@/data/campsiteData";

// Warna badge per status kavling
const statusStyles = {
  available: "bg-emerald-100 text-camp-green",
  booked: "bg-rose-100 text-rose-700",
  pending: "bg-amber-100 text-amber-800 animate-pulse",
  maintenance: "bg-gray-200 text-gray-600",
};

export default function KavlingCardList({ kavlings, selectedKavling, onSelectKavling }) {
  // Dikelompokkan seperti di Figma: Kavling 1-4 dan 5-8
  const groups = [
    { title: "Area Camping (Kavling 1 – 4)", items: kavlings.filter((k) => Number(k.number) <= 4) },
    { title: "Area Camping (Kavling 5 – 8)", items: kavlings.filter((k) => Number(k.number) >= 5) },
  ];

  return (
    <div className="space-y-6">
      {groups.map((group) =>
        group.items.length === 0 ? null : (
          <div key={group.title}>
            <h3 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-500 mb-3">
              {group.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {group.items.map((kav) => {
                const isSelected = selectedKavling?.id === kav.id;
                return (
                  <button
                    type="button"
                    key={kav.id}
                    onClick={() => onSelectKavling(kav)}
                    className={`text-left rounded-2xl p-4 border transition-all flex items-start gap-3 ${
                      isSelected
                        ? "border-camp-green bg-emerald-50/70 ring-2 ring-camp-green/30"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-heading font-black text-sm shrink-0 ${
                        isSelected ? "bg-camp-forest text-white" : "bg-gray-100 text-camp-forest"
                      }`}
                    >
                      {Number(kav.number)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-heading font-bold text-sm text-camp-forest leading-tight">
                          {kav.name}
                        </h4>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                            isSelected ? "bg-camp-forest text-white" : statusStyles[kav.status]
                          }`}
                        >
                          {isSelected ? "TERPILIH" : statusLabels[kav.status]}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 flex items-center gap-1">
                        {kav.capacity && <Users className="w-3 h-3" />}
                        {kav.capacity && kav.price != null
                          ? `Kapasitas ${kav.capacity} • ${formatRupiah(kav.price)}/mlm`
                          : kav.note}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )
      )}
    </div>
  );
}
