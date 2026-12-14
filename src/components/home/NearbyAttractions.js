import Image from "next/image";
import Link from "next/link";
import { Compass, Footprints, Clock, Trees, ArrowRight, Sparkles } from "lucide-react";
import Badge from "@/components/common/Badge";

const attractions = [
  {
    id: "curug-cijeruk",
    title: "Curug Cijeruk Eksklusif",
    badge: "15 MENIT TREKKING",
    distance: "600m dari campsite",
    description:
      "Air terjun tersembunyi dengan kolam alami yang menyegarkan, jalur trekking ramah untuk anak-anak dan pemula.",
    image: "/images/reel-1.jpg",
    tags: ["Air Terjun", "Family Trekking", "Berenang Alami"],
  },
  {
    id: "kebun-durian",
    title: "Kebun Durian Petik Langsung",
    badge: "5 MENIT DARI CAMPSITE",
    distance: "1.2 km (Drive/Walk)",
    description:
      "Cicipi legitnya durian lokal Cijeruk yang terkenal manis dan harum, langsung dipetik dari pohon warga sekitar.",
    image: "/images/reel-2.jpg",
    tags: ["Agrowisata", "Kuliner Lokal", "Petik Buah"],
  },
  {
    id: "pine-forest",
    title: "Pine Forest Morning Walk",
    badge: "SAMPING CAMPSITE",
    distance: "Langsung di area camp",
    description:
      "Jelajahi keasrian jajaran pohon pinus tinggi nan wangi damar saat kabut pagi turun, cocok untuk spot fotografi estetik.",
    image: "/images/reel-3.jpg",
    tags: ["Hutan Pinus", "Kabut Pagi", "Spot Foto"],
  },
];

export default function NearbyAttractions() {
  return (
    <section className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-50 text-camp-green border border-emerald-200/60 mb-3">
            <Compass className="w-3.5 h-3.5" />
            Eksplorasi Sekitar
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Aktivitas & Wisata Alam Terdekat
          </h2>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Mudah dijangkau dengan jalan santai atau short-drive dari area Theo Camp Cijeruk
          </p>
        </div>

        {/* 3 Attraction Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {attractions.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              {/* Image Container with Badge */}
              <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                
                {/* Distance Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold tracking-wider uppercase bg-camp-forest/90 text-camp-mint backdrop-blur-xs border border-emerald-500/30 shadow-xs">
                    <Clock className="w-3 h-3" />
                    {item.badge}
                  </span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90 font-medium">
                  <span className="flex items-center gap-1 drop-shadow-xs">
                    <Footprints className="w-3.5 h-3.5 text-camp-mint" />
                    {item.distance}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-heading font-bold text-xl text-camp-forest mb-2 group-hover:text-camp-green transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                  {item.description}
                </p>

                {/* Tags */}
                <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-xs font-medium bg-gray-50 text-gray-600 border border-gray-200/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner Note */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 via-camp-mint/10 to-teal-50 border border-emerald-200/80 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-camp-forest text-camp-mint flex items-center justify-center shrink-0">
              <Trees className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-sm md:text-base text-camp-forest">
                Butuh Pemandu Ranger Lokal untuk Trekking?
              </h4>
              <p className="text-xs md:text-sm text-gray-600">
                Pemandu Theo Camp siap mengantar grup Anda menuju Curug atau eksplorasi perkebunan secara aman.
              </p>
            </div>
          </div>
          <Link
            href="/kontak"
            className="shrink-0 inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-camp-forest hover:text-camp-green transition-colors group"
          >
            Hubungi Ranger
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
