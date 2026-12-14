"use client";

import { useState } from "react";
import { Compass, Waves } from "lucide-react";
import { formatRupiah } from "@/lib/formatters";
import { statusLabels } from "@/data/campsiteData";

// Tata letak blok kavling pada Site Plan 2D (koordinat dalam viewBox 1000x600)
const PLOT_LAYOUTS = {
  "K-01": { x: 120, y: 72, w: 165, h: 112, sizeLabel: "6×8m", zone: "Meadow Atas" },
  "K-02": { x: 285, y: 72, w: 165, h: 112, sizeLabel: "6×8m", zone: "Meadow Atas" },
  "K-03": { x: 450, y: 72, w: 165, h: 112, sizeLabel: "5×7m", zone: "Tengah" },
  "K-04": { x: 615, y: 72, w: 165, h: 112, sizeLabel: "6×8m", zone: "Tengah" },
  "K-05": { x: 120, y: 358, w: 165, h: 118, sizeLabel: "6×8m", zone: "Pine & River" },
  "K-06": { x: 285, y: 358, w: 165, h: 118, sizeLabel: "6×7m", zone: "Perawatan" },
  "K-07": { x: 450, y: 358, w: 165, h: 118, sizeLabel: "6×8m", zone: "Riverside" },
  "K-08": { x: 615, y: 358, w: 165, h: 118, sizeLabel: "6×8m", zone: "Prime River" },
};

const getPlotTheme = (status, isSelected) => {
  if (isSelected) {
    return {
      fill: "#012D1D",
      fillOpacity: 0.95,
      stroke: "#34D399",
      strokeWidth: 4,
      titleColor: "#FFFFFF",
      subColor: "#A7F3D0",
      badgeColor: "#34D399",
    };
  }
  switch (status) {
    case "available":
      return {
        fill: "#065F46",
        fillOpacity: 0.85,
        stroke: "#10B981",
        strokeWidth: 2,
        titleColor: "#FFFFFF",
        subColor: "#D1FAE5",
        badgeColor: "#6EE7B7",
      };
    case "booked":
      return {
        fill: "#4C0519",
        fillOpacity: 0.78,
        stroke: "#F43F5E",
        strokeWidth: 2,
        titleColor: "#FFE4E6",
        subColor: "#FECDD3",
        badgeColor: "#FDA4AF",
      };
    case "pending":
      return {
        fill: "#451A03",
        fillOpacity: 0.85,
        stroke: "#F59E0B",
        strokeWidth: 2,
        titleColor: "#FEF3C7",
        subColor: "#FDE68A",
        badgeColor: "#FBBF24",
      };
    default:
      return {
        fill: "#1F2937",
        fillOpacity: 0.8,
        stroke: "#6B7280",
        strokeWidth: 2,
        titleColor: "#E5E7EB",
        subColor: "#9CA3AF",
        badgeColor: "#9CA3AF",
      };
  }
};

export default function InteractiveCampsiteMap({
  kavlings,
  selectedKavling,
  onSelectKavling,
}) {
  const [hoveredKavling, setHoveredKavling] = useState(null);

  return (
    <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
      {/* Top Map Header */}
      <div className="px-5 py-4 bg-camp-forest text-white flex flex-wrap items-center justify-between gap-3 border-b border-emerald-950">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-900/80 border border-emerald-500/40 flex items-center justify-center text-camp-mint">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-emerald-300 font-bold block">
              Site Plan & Live Occupancy
            </span>
            <h3 className="font-heading font-extrabold text-sm sm:text-base text-white tracking-tight">
              Theo Camp Cijeruk • Aerial Site Plan
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/80 text-camp-mint border border-emerald-500/40">
            <span className="w-2 h-2 rounded-full bg-camp-mint animate-ping" />
            Peta Real-time
          </span>
          <span className="text-xs text-emerald-300/70 hidden sm:inline">
            Klik blok kavling untuk memilih
          </span>
        </div>
      </div>

      {/* 2D Site Plan Map Canvas dengan Palet Warna & Style Theo Camp */}
      <div className="relative w-full h-[460px] sm:h-[520px] bg-gradient-to-br from-[#1b3d2b] via-[#163424] to-[#0c2217] overflow-hidden select-none">
        <svg
          viewBox="0 0 1000 600"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.5" />
            </linearGradient>
            <pattern
              id="contourPattern"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 20 Q 20 0 40 20 T 80 20"
                fill="none"
                stroke="#22543d"
                strokeWidth="0.8"
                opacity="0.35"
              />
            </pattern>
          </defs>

          {/* Background Contour Lines */}
          <rect width="1000" height="600" fill="url(#contourPattern)" />

          {/* Batas Kawasan Site Plan */}
          <rect
            x="92"
            y="48"
            width="712"
            height="450"
            rx="16"
            fill="#0c2217"
            fillOpacity="0.35"
            stroke="#34D399"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.45"
          />

          {/* Jalan Utama Jl. Cipelang (Sisi Kanan) */}
          <path
            d="M 832 0 L 832 515 L 960 560 L 1000 560 L 1000 515 L 882 475 L 882 0 Z"
            fill="#d4d4d8"
            fillOpacity="0.18"
            stroke="#e4e4e7"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <text
            x="857"
            y="255"
            textAnchor="middle"
            fill="#ecfdf5"
            fillOpacity="0.7"
            fontSize="12"
            fontWeight="700"
            fontFamily="sans-serif"
            transform="rotate(-90 857 255)"
            letterSpacing="2"
          >
            JL. CIPELANG (AKSES MOBIL)
          </text>

          {/* Koridor Jalan Internal (ROW 5.5) */}
          <rect
            x="102"
            y="186"
            width="730"
            height="64"
            rx="6"
            fill="#d4d4d8"
            fillOpacity="0.16"
            stroke="#f4f4f5"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="218"
            x2="810"
            y2="218"
            stroke="#f4f4f5"
            strokeWidth="1.5"
            strokeDasharray="10 8"
            opacity="0.4"
          />

          <rect
            x="102"
            y="290"
            width="702"
            height="66"
            rx="6"
            fill="#d4d4d8"
            fillOpacity="0.16"
            stroke="#f4f4f5"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <line
            x1="120"
            y1="323"
            x2="785"
            y2="323"
            stroke="#f4f4f5"
            strokeWidth="1.5"
            strokeDasharray="10 8"
            opacity="0.4"
          />

          {/* Sambungan Jalan Kiri */}
          <rect
            x="64"
            y="186"
            width="50"
            height="170"
            rx="6"
            fill="#d4d4d8"
            fillOpacity="0.16"
            stroke="#f4f4f5"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />

          {/* Label Jalan & Gerbang */}
          <rect
            x="738"
            y="204"
            width="82"
            height="28"
            rx="6"
            fill="#012D1D"
            stroke="#10b981"
            strokeWidth="1.2"
          />
          <text
            x="779"
            y="222"
            textAnchor="middle"
            fill="#ecfdf5"
            fontSize="10"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            GERBANG
          </text>

          <text
            x="430"
            y="214"
            textAnchor="middle"
            fill="#ecfdf5"
            fillOpacity="0.7"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="1.5"
          >
            ROW 5.5 • JALUR AKSES KAVLING
          </text>
          <text
            x="430"
            y="319"
            textAnchor="middle"
            fill="#ecfdf5"
            fillOpacity="0.7"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="1.5"
          >
            ROW 5.5 • AKSES RIVERSIDE
          </text>

          {/* Blok Fasilitas Tengah (Pos Ranger, Toilet/Shower, Api Unggun) */}
          <rect
            x="140"
            y="254"
            width="175"
            height="32"
            rx="8"
            fill="#012D1D"
            stroke="#10b981"
            strokeWidth="1.5"
            opacity="0.95"
          />
          <text
            x="227"
            y="274"
            textAnchor="middle"
            fill="#ecfdf5"
            fontSize="10.5"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            POS RANGER & PARKIR
          </text>

          <rect
            x="340"
            y="254"
            width="185"
            height="32"
            rx="8"
            fill="#012D1D"
            stroke="#38bdf8"
            strokeWidth="1.5"
            opacity="0.95"
          />
          <text
            x="432"
            y="274"
            textAnchor="middle"
            fill="#e0f2fe"
            fontSize="10.5"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            🚿 TOILET & AIR HANGAT
          </text>

          <rect
            x="550"
            y="254"
            width="170"
            height="32"
            rx="8"
            fill="#451a03"
            stroke="#f59e0b"
            strokeWidth="1.5"
            opacity="0.9"
          />
          <text
            x="635"
            y="274"
            textAnchor="middle"
            fill="#fef3c7"
            fontSize="10.5"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            🔥 AREA API UNGGUN
          </text>

          {/* Aliran Sungai Cijeruk (Bagian Bawah) */}
          <path
            d="M 0 525 Q 250 495, 500 525 T 830 515 L 830 600 L 0 600 Z"
            fill="url(#riverGrad)"
          />
          <path
            d="M 20 550 Q 250 520, 500 550 T 810 540"
            fill="none"
            stroke="#67e8f9"
            strokeWidth="2.5"
            strokeDasharray="8 5"
            opacity="0.65"
          />
          <text
            x="430"
            y="574"
            textAnchor="middle"
            fill="#a5f3fc"
            fontSize="12"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="2"
          >
            ~~~ SUNGAI CIJERUK (RIVERSIDE ZONE) ~~~
          </text>

          {/* Label Site Plan & Skala di Sisi Kanan */}
          <text
            x="938"
            y="270"
            textAnchor="middle"
            fill="#6EE7B7"
            fillOpacity="0.55"
            fontSize="26"
            fontWeight="800"
            fontFamily="sans-serif"
            transform="rotate(-90 938 270)"
            letterSpacing="3"
          >
            SITE PLAN
          </text>
          <text
            x="965"
            y="270"
            textAnchor="middle"
            fill="#A7F3D0"
            fillOpacity="0.45"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            transform="rotate(-90 965 270)"
            letterSpacing="1.5"
          >
            SKALA 1 : 500
          </text>

          {/* BLOK KAVLING INTERAKTIF (01 - 08) */}
          {kavlings.map((kav) => {
            const layout = PLOT_LAYOUTS[kav.id];
            if (!layout) return null;

            const isSelected = selectedKavling?.id === kav.id;
            const isHovered = hoveredKavling?.id === kav.id;
            const theme = getPlotTheme(kav.status, isSelected);

            return (
              <g
                key={kav.id}
                onClick={() => onSelectKavling(kav)}
                onMouseEnter={() => setHoveredKavling(kav)}
                onMouseLeave={() => setHoveredKavling(null)}
                className="cursor-pointer transition-all"
              >
                {/* Kotak Kavling */}
                <rect
                  x={layout.x}
                  y={layout.y}
                  width={layout.w}
                  height={layout.h}
                  rx="8"
                  fill={theme.fill}
                  fillOpacity={theme.fillOpacity}
                  stroke={theme.stroke}
                  strokeWidth={isHovered && !isSelected ? 3 : theme.strokeWidth}
                />

                {/* Inner dashed highlight saat dipilih */}
                {isSelected && (
                  <rect
                    x={layout.x + 5}
                    y={layout.y + 5}
                    width={layout.w - 10}
                    height={layout.h - 10}
                    rx="5"
                    fill="none"
                    stroke="#A7F3D0"
                    strokeWidth="1.5"
                    strokeDasharray="5 3"
                  />
                )}

                {/* Kode Kavling */}
                <text
                  x={layout.x + layout.w / 2}
                  y={layout.y + 42}
                  textAnchor="middle"
                  fill={theme.titleColor}
                  fontSize="21"
                  fontWeight="900"
                  fontFamily="sans-serif"
                >
                  K{kav.number}
                </text>

                {/* Ukuran & Zona */}
                <text
                  x={layout.x + layout.w / 2}
                  y={layout.y + 65}
                  textAnchor="middle"
                  fill={theme.subColor}
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {kav.plotSize || layout.sizeLabel} • {layout.zone}
                </text>

                {/* Harga / Status */}
                <text
                  x={layout.x + layout.w / 2}
                  y={layout.y + 90}
                  textAnchor="middle"
                  fill={theme.badgeColor}
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  {kav.status === "available" && kav.price
                    ? formatRupiah(kav.price)
                    : statusLabels[kav.status]}
                </text>

                {/* Simbol Silang (X) halus untuk BOOKED */}
                {kav.status === "booked" && (
                  <g pointerEvents="none" opacity="0.45">
                    <line
                      x1={layout.x + 14}
                      y1={layout.y + 12}
                      x2={layout.x + layout.w - 14}
                      y2={layout.y + layout.h - 12}
                      stroke="#FB7185"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <line
                      x1={layout.x + layout.w - 14}
                      y1={layout.y + 12}
                      x2={layout.x + 14}
                      y2={layout.y + layout.h - 12}
                      stroke="#FB7185"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Simbol Titik untuk PENDING */}
                {kav.status === "pending" && (
                  <circle
                    cx={layout.x + layout.w - 18}
                    cy={layout.y + 18}
                    r="6"
                    fill="#FBBF24"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    pointerEvents="none"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Labels Overlay */}
        <div className="absolute top-3 left-4 text-white/50 text-[10px] font-mono tracking-widest uppercase pointer-events-none">
          ▲ KONTUR UTARA • LERENG G. SALAK
        </div>

        {/* Floating Tooltip Detail Kavling saat Hover */}
        {hoveredKavling && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-60 bg-gray-900/95 backdrop-blur-md text-white p-3.5 rounded-2xl border border-white/20 shadow-2xl z-30 pointer-events-none">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold text-camp-mint uppercase tracking-wider">
                Kavling #{hoveredKavling.number}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  hoveredKavling.status === "available"
                    ? "bg-emerald-900/80 text-emerald-300 border border-emerald-500/30"
                    : hoveredKavling.status === "pending"
                    ? "bg-amber-900/80 text-amber-300 border border-amber-500/30"
                    : hoveredKavling.status === "maintenance"
                    ? "bg-gray-700 text-gray-200 border border-gray-500/30"
                    : "bg-rose-900/80 text-rose-300 border border-rose-500/30"
                }`}
              >
                {statusLabels[hoveredKavling.status]}
              </span>
            </div>

            <p className="font-heading font-bold text-sm text-white leading-tight">
              {hoveredKavling.name}
            </p>

            <div className="text-[11px] text-gray-300 flex items-center justify-between pt-2 border-t border-gray-700/60 mt-2">
              <span>{hoveredKavling.capacity ?? hoveredKavling.note}</span>
              {hoveredKavling.price != null && (
                <span className="font-bold text-camp-mint">
                  {formatRupiah(hoveredKavling.price)}/mlm
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Map Legend Bar */}
      <div className="p-4 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-600">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <span className="font-bold text-camp-forest">Keterangan Denah:</span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-emerald-600 border border-emerald-400 inline-block" />
            Tersedia
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs bg-rose-500 inline-block" />
            Terisi (✕)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            Menunggu Bayar
          </span>
          <span className="flex items-center gap-1.5">
            <Waves className="w-3.5 h-3.5 text-cyan-600" />
            Aliran Sungai (Riverside Zone)
          </span>
        </div>

        <div className="text-gray-500 text-[11px]">
          Kavling terpilih saat ini:{" "}
          <strong className="text-camp-forest font-heading text-xs">
            #{selectedKavling?.number} {selectedKavling?.name}
          </strong>
        </div>
      </div>
    </div>
  );
}
