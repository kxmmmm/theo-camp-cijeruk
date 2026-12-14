import Image from "next/image";
import Link from "next/link";
import { Star, Users, Zap, Check, ArrowRight, ShieldCheck } from "lucide-react";
import Button from "@/components/common/Button";
import Badge from "@/components/common/Badge";
import { formatRupiah } from "@/lib/formatters";

export default function AccommodationGrid() {
  const packages = [
    {
      id: "safari-riverside",
      badge: "Sisa 2 Slot",
      badgeVariant: "amber",
      title: "Glamping Riverside Suite",
      rating: "4.9",
      price: 650000,
      unit: "malam",
      image: "/images/tenda-safari-riverside.jpg",
      description:
        "Tenda safari siap huni lengkap kasur empuk, bantal, selimut tebal, terminal listrik 220V, dan pemandangan sungai.",
      chips: ["4 Orang", "Kasur Queen", "Listrik Gratis"],
      features: [
        "Kasur spring bed tebal + seprai laundry wangi",
        "Pemandangan & suara gemercik aliran sungai",
        "Terminal colokan listrik 220V untuk gadget",
      ],
    },
    {
      id: "dome-family",
      badge: "Tersedia 4 Kavling",
      badgeVariant: "mint",
      title: "Tenda Dome Family Camp",
      rating: "4.8",
      price: 350000,
      unit: "malam",
      image: "/images/tenda-dome-family.jpg",
      description:
        "Sewa kavling rumput premium include tenda dome waterproof double-layer 4P, matras busa tebal, dan lampu tenda LED.",
      chips: ["4 Orang", "Rumput Halus", "Dekat Toilet"],
      features: [
        "Tenda dome double-layer tahan hujan deras",
        "Matras tidur empuk & lampu penerangan LED",
        "Lokasi strategis dekat fasilitas sanitasi",
      ],
    },
    {
      id: "campervan-pitch",
      badge: "Tersedia 3 Pitch",
      badgeVariant: "mint",
      title: "Campervan Pitch Meadow",
      rating: "4.9",
      price: 250000,
      unit: "mobil",
      image: "/images/campervan-pitch-meadow.jpg",
      description:
        "Kavling khusus kendaraan camping (SUV / Van) dengan akses colokan listrik outdoor langsung dan keran air bersih di samping mobil.",
      chips: ["1 Mobil + Awning", "Keran Pribadi", "Listrik 16A"],
      features: [
        "Lahan parkir kavling rumput privat 6x8 meter",
        "Koneksi kabel colokan listrik 16A langsung",
        "Kran air bersih eksklusif di samping kendaraan",
      ],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-camp-green bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
              PILIHAN AKOMODASI
            </span>
            <h2 className="mt-3 font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
              Pilihan Tempat Istirahat Terbaik
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Kavling tertata rapi sesuai kontur alami pegunungan untuk kenyamanan tidur Anda.
            </p>
          </div>
          <Link
            href="/reservasi"
            className="text-sm font-bold text-camp-green hover:text-emerald-700 flex items-center gap-1.5 transition-colors self-start md:self-auto"
          >
            Lihat Ketersediaan Semua Kavling <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-56 sm:h-60 w-full overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant={pkg.badgeVariant}>
                    {pkg.badge}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-gray-800 shadow-xs">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{pkg.rating}</span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Title & Price */}
                <div className="mb-3">
                  <h3 className="font-heading font-bold text-xl text-camp-forest mb-1">
                    {pkg.title}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-heading font-extrabold text-2xl text-camp-green">
                      {formatRupiah(pkg.price)}
                    </span>
                    <span className="text-xs text-gray-500">/ {pkg.unit}</span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Chips */}
                <div className="flex flex-wrap gap-1.5 mb-5 pb-5 border-b border-gray-100">
                  {pkg.chips.map((chip, cIdx) => (
                    <span
                      key={cIdx}
                      className="px-2.5 py-1 bg-gray-100 rounded-lg text-[11px] font-medium text-gray-700"
                    >
                      {chip}
                    </span>
                  ))}
                </div>

                {/* Feature Bullet List */}
                <ul className="space-y-2 mb-6 text-xs text-gray-600 flex-1">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-camp-green shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  href={`/reservasi?package=${pkg.id}`}
                  variant="primary"
                  size="md"
                  className="w-full font-bold shadow-xs hover:shadow-md"
                >
                  Pilih Kavling Ini
                </Button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
