"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Ticket, CreditCard, ArrowLeft, CheckCircle2 } from "lucide-react";
import BookingStepper from "@/components/cek-reservasi/BookingStepper";
import BookingForm, { defaultAddOns } from "@/components/cek-reservasi/BookingForm";
import BookingSummarySidebar from "@/components/cek-reservasi/BookingSummarySidebar";
import ETicketCard from "@/components/cek-reservasi/ETicketCard";
import ETicketGuideSidebar from "@/components/cek-reservasi/ETicketGuideSidebar";
import { kavlingList } from "@/data/campsiteData";

export default function CekReservasiContainer() {
  const searchParams = useSearchParams();
  const codeParam = searchParams.get("code");
  const kavlingParam = searchParams.get("kavling");

  // View state: 'booking' (Form Booking & Pembayaran) OR 'ticket' (E-Tiket & Bukti Reservasi)
  const [activeView, setActiveView] = useState(codeParam ? "ticket" : "booking");
  const [searchCodeInput, setSearchCodeInput] = useState(codeParam || "");

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    whatsapp: "",
    email: "",
    city: "",
    adults: "",
    children: "",
    vehicleType: "",
    plateNumber: "",
    specialNotes: "",
  });

  // Selected Kavling (defaults to Kavling #08 Riverside Premium Suite)
  const selectedKavling = kavlingList.find((k) => k.id === (kavlingParam || "K-08")) || kavlingList[7];

  // Selected Add-ons
  const [selectedAddOns, setSelectedAddOns] = useState([defaultAddOns[0]]); // Paket Kayu Bakar

  // Payment Scheme ('dp' or 'full')
  const [paymentScheme, setPaymentScheme] = useState("dp");
  const [paymentMethod, setPaymentMethod] = useState("qris");

  // Total bill
  const totalBill =
    (selectedKavling.price || 650000) +
    selectedAddOns.reduce((s, a) => s + a.price, 0) +
    20000; // Biaya Kebersihan

  // Handle Proceed to Payment (switches to ETicket view)
  const handleProceedToPayment = () => {
    setActiveView("ticket");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Handle Search Code
  const handleSearchCode = (e) => {
    e.preventDefault();
    if (searchCodeInput.trim()) {
      setActiveView("ticket");
    }
  };

  return (
    <div className="space-y-8">
      
      {/* TOP VIEW SWITCHER & SEARCH LOOKUP BAR */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Toggle View Tabs */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={() => setActiveView("booking")}
            className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeView === "booking"
                ? "bg-camp-forest text-white shadow-xs"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Form Booking & Pembayaran</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView("ticket")}
            className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeView === "ticket"
                ? "bg-camp-forest text-white shadow-xs"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>E-Tiket & Bukti Reservasi</span>
          </button>
        </div>

        {/* Invoice / Code Search Input */}
        <form onSubmit={handleSearchCode} className="w-full md:w-auto flex items-center gap-2">
          <div className="relative flex-grow md:w-72">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchCodeInput}
              onChange={(e) => setSearchCodeInput(e.target.value)}
              placeholder="Cari Kode: THEO-20251024-08"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs font-mono text-camp-forest uppercase focus:outline-none focus:border-camp-green"
            />
          </div>
          <button
            type="submit"
            className="cursor-pointer px-3.5 py-2 rounded-xl bg-camp-green hover:bg-camp-green-hover text-white text-xs font-bold transition-colors shrink-0"
          >
            Cari
          </button>
        </form>
      </div>

      {/* VIEW 1: FORM BOOKING & PEMBAYARAN */}
      {activeView === "booking" && (
        <div className="space-y-8">
          <BookingStepper currentStep={2} selectedKavling={selectedKavling} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 60% Form */}
            <div className="lg:col-span-7">
              <BookingForm
                formData={formData}
                setFormData={setFormData}
                selectedAddOns={selectedAddOns}
                setSelectedAddOns={setSelectedAddOns}
                paymentScheme={paymentScheme}
                setPaymentScheme={setPaymentScheme}
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                totalAmount={totalBill}
              />
            </div>

            {/* Right 40% Sticky Summary */}
            <div className="lg:col-span-5">
              <BookingSummarySidebar
                selectedKavling={selectedKavling}
                selectedAddOns={selectedAddOns}
                paymentScheme={paymentScheme}
                onProceedToPayment={handleProceedToPayment}
              />
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: E-TIKET & BUKTI RESERVASI */}
      {activeView === "ticket" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 55% E-Ticket Card */}
            <div className="lg:col-span-7">
              <ETicketCard
                bookingData={{
                  code: searchCodeInput || "#THEO-20251024-08",
                  guestName: formData.fullName || "Bima Arya Nugraha",
                  plotNumber: selectedKavling.number || "08",
                  kavlingName: selectedKavling.name || "Riverside Premium Suite",
                  plateNumber: formData.plateNumber || "B 1842 THE",
                }}
              />
            </div>

            {/* Right 45% Guide & SOP */}
            <div className="lg:col-span-5">
              <ETicketGuideSidebar />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
