"use client";

import { useState, useEffect } from "react";
import { Check, Clock, AlertTriangle, ShieldCheck, Sparkles } from "lucide-react";

export default function BookingStepper({ currentStep = 2, selectedKavling }) {
  // 15-minute countdown timer
  const [secondsLeft, setSecondsLeft] = useState(14 * 60 + 30);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const formatTimer = (totalSecs) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const steps = [
    { num: 1, label: "Pilih Kavling", status: "completed" },
    { num: 2, label: "Data & Rincian", status: currentStep === 2 ? "active" : "upcoming" },
    { num: 3, label: "Pembayaran", status: currentStep === 3 ? "active" : "upcoming" },
    { num: 4, label: "E-Tiket", status: currentStep === 4 ? "completed" : "upcoming" },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Top Stepper Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold tracking-widest text-camp-green uppercase block">
              RESERVASI KEMAH TERVERIFIKASI
            </span>
            <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-camp-forest tracking-tight">
              Checkout & Pelunasan Kavling
            </h1>
          </div>

          {/* Stepper Dots & Labels */}
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1">
            {steps.map((step, idx) => {
              const isDone = step.status === "completed";
              const isActive = step.status === "active";

              return (
                <div key={step.num} className="flex items-center gap-2 shrink-0">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-heading font-bold text-xs sm:text-sm transition-all ${
                      isDone
                        ? "bg-camp-green text-white shadow-xs"
                        : isActive
                        ? "bg-camp-forest text-white ring-4 ring-emerald-100 shadow-xs"
                        : "bg-gray-100 text-gray-400 border border-gray-200"
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.num}
                  </div>
                  <span
                    className={`text-xs font-semibold whitespace-nowrap ${
                      isActive
                        ? "text-camp-forest font-bold"
                        : isDone
                        ? "text-camp-green"
                        : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </span>

                  {idx < steps.length - 1 && (
                    <div className="w-4 sm:w-8 h-0.5 bg-gray-200 mx-1" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Urgency Banner (Locked Pitch Timer) */}
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50/60 to-emerald-50 border border-emerald-200/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-camp-forest text-camp-mint flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading font-extrabold text-sm sm:text-base text-camp-forest">
                  Kavling #{selectedKavling?.number || "08"} ({selectedKavling?.name || "Riverside Premium Suite"}) dikunci sementara untuk Anda
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 text-camp-green border border-emerald-300/60">
                  <Sparkles className="w-3 h-3" />
                  Locked Pitch
                </span>
              </div>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                Area kavling tepi sungai paling privat dekat gemercik air dan akses toilet langsung.
              </p>
            </div>
          </div>

          {/* Countdown Clock Box */}
          <div className="flex items-center gap-2.5 bg-white px-4 py-2.5 rounded-xl border border-emerald-300 shadow-xs shrink-0 self-stretch sm:self-auto justify-between sm:justify-start">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
              <Clock className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>Sisa Waktu:</span>
            </div>
            <span className="font-mono text-base font-black text-rose-600 tracking-wider">
              {formatTimer(secondsLeft)}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
