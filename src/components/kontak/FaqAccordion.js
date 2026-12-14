"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { faqs } from "@/data/faq";

export default function FaqAccordion() {
  const [openId, setOpenId] = useState("faq-1"); // Open first FAQ by default

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-14 md:py-20 bg-white border-b border-camp-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold tracking-widest text-camp-green uppercase block">
            TANYA JAWAB POPULER
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            FAQ Komunikasi & Reservasi
          </h2>
          <p className="text-sm text-gray-600 max-w-xl mx-auto leading-relaxed">
            Klik kartu pertanyaan di bawah untuk membuka informasi detail mengenai sinyal, kedatangan malam, dan holding slot.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all overflow-hidden ${
                  isOpen
                    ? "bg-emerald-50/60 border-camp-green shadow-xs"
                    : "bg-white border-camp-border hover:border-gray-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="cursor-pointer w-full p-5 text-left flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider bg-camp-mint-light text-camp-green shrink-0">
                      {faq.badge}
                    </span>
                    <h3 className="font-heading font-bold text-sm sm:text-base text-camp-forest leading-snug">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-transform duration-300 ${
                      isOpen
                        ? "rotate-180 bg-camp-forest text-white border-camp-forest"
                        : "bg-gray-50 text-gray-400 border-gray-200"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-emerald-100/60">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
