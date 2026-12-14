import HeroSection from "@/components/home/HeroSection";
import UspSection from "@/components/home/UspSection";
import AccommodationGrid from "@/components/home/AccommodationGrid";
import CampsiteMapTeaser from "@/components/home/CampsiteMapTeaser";
import FacilitiesHighlights from "@/components/home/FacilitiesHighlights";
import NearbyAttractions from "@/components/home/NearbyAttractions";

export const metadata = {
  title: "Theo Camp Cijeruk • Riverside & Mountain Campsite Bogor",
  description:
    "Nikmati pengalaman berkemah tepi sungai alami dan panorama city light Bogor di Theo Camp Cijeruk. Reservasi kavling camping, tenda dome, dan glamping dengan fasilitas air hangat lengkap.",
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section with Quick Booking Widget */}
      <HeroSection />

      {/* 2. USP / Mengapa Memilih Theo Camp */}
      <UspSection />

      {/* 3. Featured Accommodation Grid */}
      <AccommodationGrid />

      {/* 4. Campsite Map Blueprint & Availability Teaser */}
      <CampsiteMapTeaser />

      {/* 5. Fasilitas Campsite Highlights */}
      <FacilitiesHighlights />

      {/* 6. Wisata Terdekat & Aktivitas Alam */}
      <NearbyAttractions />

    </div>
  );
}
