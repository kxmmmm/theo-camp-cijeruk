import { Mountain, Sunrise, Droplets, Zap } from "lucide-react";
import Breadcrumb from "@/components/common/Breadcrumb";
import { facilityStats } from "@/data/facilities";

const icons = { Mountain, Sunrise, Droplets, Zap };

/** Sub-header halaman Fasilitas: breadcrumb, judul, dan 4 statistik. */
export default function FasilitasHero() {
  return (
    <section className="relative bg-camp-gray-light overflow-hidden">
      {/* Gradien radial lembut (Figma: layer "Gradient") */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-14">
        <Breadcrumb items={[{ name: "Fasilitas & Galeri" }]} />

        <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-camp-green">
              DOKUMENTASI & FASILITAS RESMI
            </span>
            <h1 className="mt-2 font-heading font-extrabold text-3xl md:text-4xl text-camp-forest tracking-tight">
              Fasilitas & Galeri Theo Camp
            </h1>
            <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">
              Kenyamanan modern berpadu dengan keasrian alam tropis di kaki Gunung Salak demi pengalaman menginap tanpa repot.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap gap-3 shrink-0">
            {facilityStats.map((stat) => {
              const Icon = icons[stat.icon];
              return (
                <div
                  key={stat.label}
                  className="bg-white rounded-xl border border-camp-border px-3.5 py-3 shadow-xs sm:shrink-0"
                >
                  <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
                    <Icon className="w-3.5 h-3.5 text-camp-green shrink-0" />
                    <span>{stat.label}</span>
                  </div>
                  <p className="mt-1 font-heading font-bold text-xs sm:text-sm text-camp-forest leading-snug sm:whitespace-nowrap">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
