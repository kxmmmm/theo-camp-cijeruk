import { BadgeCheck } from "lucide-react";
import FacilityCard from "@/components/fasilitas/FacilityCard";
import { facilities } from "@/data/facilities";

/** Section "Fasilitas Unggulan Campsite" — grid 6 kartu. */
export default function FacilitiesGrid() {
  return (
    <section className="pt-4 pb-14 md:pt-6 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-4">
          <span className="inline-flex items-center gap-1.5 self-start md:self-auto px-3 py-1.5 rounded-full bg-camp-mint-light text-camp-green text-xs font-semibold">
            <BadgeCheck className="w-4 h-4" />
            Terinspeksi & Terawat Setiap Hari
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility) => (
            <FacilityCard key={facility.id} facility={facility} />
          ))}
        </div>
      </div>
    </section>
  );
}
