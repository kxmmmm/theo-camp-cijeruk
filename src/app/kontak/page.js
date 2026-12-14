import KontakHero from "@/components/kontak/KontakHero";
import WhatsAppChannels from "@/components/kontak/WhatsAppChannels";
import MessageGenerator from "@/components/kontak/MessageGenerator";
import FaqAccordion from "@/components/kontak/FaqAccordion";
import LocationMapBanner from "@/components/kontak/LocationMapBanner";

export const metadata = {
  title: "Kontak WhatsApp Resmi & Pos Ranger • Theo Camp Cijeruk",
  description:
    "Hubungi tim admin reservasi, pos ranger piket 24 jam, dan hotline darurat Theo Camp Cijeruk. Generator format pesan otomatis, direktori kontak, dan FAQ seputar camping lereng Gunung Salak.",
};

export default function KontakPage() {
  return (
    <div className="bg-[#FBFBFC] min-h-screen">
      {/* 1. Hero Header & Quick Status Strip */}
      <KontakHero />

      {/* 2. 3 Quick WhatsApp Contact Channels */}
      <WhatsAppChannels />

      {/* 3. Interactive WhatsApp Message Builder & Visual Context */}
      <MessageGenerator />

      {/* 4. Frequently Asked Questions (FAQ) */}
      <FaqAccordion />

      {/* 5. Pos Koordinasi, Physical Location & Map Banner */}
      <LocationMapBanner />
    </div>
  );
}
