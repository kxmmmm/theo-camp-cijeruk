import Image from "next/image";
import { Play, Eye } from "lucide-react";
import { videoReels } from "@/data/gallery";

/**
 * 3 kartu video reels. Saat ini hanya thumbnail — tombol "Putar Video"
 * nonaktif sampai link video (videoUrl) tersedia.
 */
export default function VideoReels() {
  return (
    <div className="mt-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-camp-green">VIDEO REALITA LAPANGAN</span>
          <h3 className="mt-1 font-heading font-bold text-xl text-camp-forest">3 Video Reels Suasana Asli</h3>
        </div>
        <span className="text-xs text-gray-500">Diperbarui setiap akhir pekan</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {videoReels.map((reel) => (
          <article key={reel.id} className="bg-white rounded-2xl overflow-hidden border border-camp-border shadow-xs flex flex-col">
            <div className="relative aspect-[9/12] bg-camp-forest">
              <Image src={reel.thumbnail} alt={reel.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[11px] font-semibold">
                {reel.label}
              </span>
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/60 text-white text-[11px] font-mono">
                {reel.duration}
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-white/90 text-camp-forest flex items-center justify-center shadow-lg">
                  <Play className="w-6 h-6 ml-0.5" />
                </span>
              </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <h4 className="font-heading font-bold text-sm text-camp-forest">{reel.title}</h4>
              <p className="mt-1 text-xs text-gray-600 leading-relaxed flex-1">{reel.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[11px] text-gray-500">
                  <Eye className="w-3.5 h-3.5" /> {reel.views}
                </span>
                {reel.videoUrl ? (
                  <a
                    href={reel.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-camp-green hover:underline"
                  >
                    Putar Video
                  </a>
                ) : (
                  <span className="text-xs font-bold text-gray-400 cursor-not-allowed" title="Link video belum tersedia">
                    Putar Video
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
