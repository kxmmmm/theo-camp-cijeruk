"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryCategories, galleryItems } from "@/data/gallery";

/**
 * Galeri foto dengan tab filter kategori.
 * "use client" diperlukan karena memakai useState untuk tab aktif.
 */
export default function InteractiveGallery() {
  const [active, setActive] = useState("Semua");
  const items = active === "Semua" ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <div>
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold tracking-widest text-camp-green">POTRET NYATA SUASANA</span>
        <h2 className="mt-2 font-heading font-extrabold text-2xl md:text-3xl text-camp-forest">
          Galeri Foto & Video Campsite
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Saksikan keindahan nyata suasana pagi berkabut, senja keemasan, hingga gemerlap syahdu
          malam di Theo Camp Cijeruk.
        </p>
      </div>

      {/* Tab filter (bisa digeser horizontal di mobile) */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-1 sm:justify-center">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
              active === cat
                ? "bg-camp-forest text-white border-camp-forest"
                : "bg-white text-gray-600 border-camp-border hover:border-camp-green hover:text-camp-green"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <figure key={item.id} className="group bg-white rounded-2xl overflow-hidden border border-camp-border shadow-xs">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <figcaption className="p-4">
              <span className="text-[10px] font-bold tracking-widest text-camp-green uppercase">
                {item.category}
              </span>
              <h3 className="mt-1 font-heading font-bold text-base text-camp-forest">{item.title}</h3>
              <p className="mt-1 text-xs text-gray-600 leading-relaxed">{item.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
