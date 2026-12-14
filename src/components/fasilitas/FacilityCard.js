import { Tent, ShowerHead, Flame, Coffee, ShieldCheck, Camera, CheckCircle2 } from "lucide-react";

const icons = { Tent, ShowerHead, Flame, Coffee, ShieldCheck, Camera };

/** Satu kartu fasilitas (dipakai 6x di FacilitiesGrid). */
export default function FacilityCard({ facility }) {
  const Icon = icons[facility.icon] ?? Tent;

  return (
    <article className="bg-white rounded-2xl border border-camp-border p-6 flex flex-col shadow-xs hover:shadow-card-hover transition-shadow">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-camp-mint-light text-camp-green flex items-center justify-center">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold text-camp-green">{facility.category}</span>
      </div>

      <h3 className="mt-4 font-heading font-bold text-lg text-camp-forest">{facility.title}</h3>
      <p className="mt-2 text-sm text-gray-600 leading-relaxed">{facility.description}</p>

      <ul className="mt-4 space-y-2 flex-1">
        {facility.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-xs text-gray-700">
            <CheckCircle2 className="w-4 h-4 text-camp-mint shrink-0" />
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-5 pt-4 border-t border-gray-100">
        <p className="text-[10px] font-bold tracking-widest text-gray-400">{facility.metaLabel}</p>
        <p className="text-sm font-bold text-camp-forest mt-0.5">{facility.metaValue}</p>
      </div>
    </article>
  );
}
