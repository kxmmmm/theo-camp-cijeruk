"use client";

import { useState, useMemo } from "react";
import { kavlingList, addOnsList } from "@/data/campsiteData";
import ReservasiFilterRibbon from "@/components/reservasi/ReservasiFilterRibbon";
import InteractiveCampsiteMap from "@/components/reservasi/InteractiveCampsiteMap";
import KavlingCardList from "@/components/reservasi/KavlingCardList";
import BookingSidebar from "@/components/reservasi/BookingSidebar";

export default function ReservasiInteractiveContainer() {
  // Filters state
  const [checkIn, setCheckIn] = useState("2025-10-24");
  const [checkOut, setCheckOut] = useState("2025-10-25");
  const [selectedType, setSelectedType] = useState("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Selected kavling: Default to Kavling #08 (Kavling Safari VIP Summit / Riverside Premium Suite)
  const [selectedKavlingId, setSelectedKavlingId] = useState("K-08");

  // Selected add-ons
  const [selectedAddOns, setSelectedAddOns] = useState([
    addOnsList[0], // Default pre-selected: Paket Kayu Bakar
  ]);

  // Filter kavlings
  const filteredKavlings = useMemo(() => {
    return kavlingList.filter((kav) => {
      if (selectedType !== "all" && kav.type !== selectedType) {
        return false;
      }
      if (onlyAvailable && kav.status !== "available") {
        return false;
      }
      return true;
    });
  }, [selectedType, onlyAvailable]);

  // Selected kavling object
  const selectedKavling = useMemo(() => {
    return kavlingList.find((k) => k.id === selectedKavlingId) || kavlingList[0];
  }, [selectedKavlingId]);

  // Handle add-on toggle
  const handleToggleAddOn = (addon) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) {
        return prev.filter((a) => a.id !== addon.id);
      } else {
        return [...prev, addon];
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Date & Status Filter Ribbon */}
      <ReservasiFilterRibbon
        checkIn={checkIn}
        setCheckIn={setCheckIn}
        checkOut={checkOut}
        setCheckOut={setCheckOut}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        onlyAvailable={onlyAvailable}
        setOnlyAvailable={setOnlyAvailable}
      />

      {/* 2. Main 2-Column Layout (Left 68%, Right 32%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Map & Kavling Cards */}
        <div className="lg:col-span-8 space-y-6">
          <InteractiveCampsiteMap
            kavlings={filteredKavlings}
            selectedKavling={selectedKavling}
            onSelectKavling={(k) => setSelectedKavlingId(k.id)}
          />

          <KavlingCardList
            kavlings={filteredKavlings}
            selectedKavling={selectedKavling}
            onSelectKavling={(k) => setSelectedKavlingId(k.id)}
          />
        </div>

        {/* Right Column: Sticky Booking Detail & Add-ons Summary */}
        <div className="lg:col-span-4">
          <BookingSidebar
            selectedKavling={selectedKavling}
            checkIn={checkIn}
            checkOut={checkOut}
            selectedAddOns={selectedAddOns}
            onToggleAddOn={handleToggleAddOn}
          />
        </div>
      </div>
    </div>
  );
}
