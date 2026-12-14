import FasilitasHero from "@/components/fasilitas/FasilitasHero";
import FacilitiesGrid from "@/components/fasilitas/FacilitiesGrid";
import InteractiveGallery from "@/components/fasilitas/InteractiveGallery";
import VideoReels from "@/components/fasilitas/VideoReels";
import LayoutReferenceBanner from "@/components/fasilitas/LayoutReferenceBanner";
import FasilitasCta from "@/components/fasilitas/FasilitasCta";

export const metadata = {
  title: "Fasilitas & Galeri • Theo Camp Cijeruk",
  description:
    "Kenyamanan modern berpadu dengan keasrian alam tropis di kaki Gunung Salak demi pengalaman menginap tanpa repot.",
};

export default function FasilitasPage() {
  return (
    <div className="bg-camp-gray min-h-screen">
      {/* 1. Sub-Header & Breadcrumb Bar */}
      <FasilitasHero />

      {/* 2. Facilities Section (6 Kartu Fasilitas Unggulan) */}
      <FacilitiesGrid />

      {/* 3. Interactive Gallery & Media Section */}
      <section className="bg-camp-gray-light py-14 md:py-20 border-y border-camp-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Filterable Photo Gallery */}
          <InteractiveGallery />

          {/* 3 Video Reels Suasana Asli */}
          <VideoReels />
        </div>
      </section>

      {/* 4. Interactive Campsite Layout Reference Banner */}
      <LayoutReferenceBanner />

      {/* 5. Call to Action Banner */}
      <FasilitasCta />
    </div>
  );
}
