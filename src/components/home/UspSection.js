import { Car, Layers, Waves, Sparkles } from "lucide-react";

export default function UspSection() {
  const uspItems = [
    {
      icon: Car,
      title: "Akses Mobil & Parkir Kavling",
      description:
        "Akses jalan aspal dan cor beton mulus langsung hingga samping kavling camping, memudahkan menurunkan perlengkapan tanpa perlu angkat berat.",
    },
    {
      icon: Layers,
      title: "Kavling Bertingkat & Privat",
      description:
        "Kontur alami terasering pegunungan memastikan setiap kavling memiliki privasi tinggi dan sudut pandang lanskap lepas tanpa terhalang.",
    },
    {
      icon: Waves,
      title: "Sanitasi Bersih & Air Hangat",
      description:
        "Nikmati mandi shower air hangat 24 jam setelah beraktivitas dingin di pegunungan. Toilet duduk higienis bersih dengan pengawasan ranger aktif.",
    },
    {
      icon: Sparkles,
      title: "City Light & Sungai Alami",
      description:
        "Pemandangan gemerlap lampu kota Bogor saat malam tanpa polusi udara, serta gemercik tepian anak sungai jernih berbatuan untuk relaksasi alami.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-camp-green bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            KEUNGGULAN UTAMA
          </span>
          <h2 className="mt-3 font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-camp-forest tracking-tight">
            Mengapa Memilih Theo Camp Cijeruk?
          </h2>
          <p className="mt-3 text-sm md:text-base text-gray-600">
            Kombinasi seimbang antara ketenangan hutan belantara dan kenyamanan fasilitas modern untuk pengalaman berkemah tanpa rasa cemas.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {uspItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-gray-50/80 hover:bg-emerald-50/50 border border-gray-200/70 hover:border-emerald-300 transition-all duration-300 shadow-2xs hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-camp-green flex items-center justify-center mb-5 group-hover:bg-camp-green group-hover:text-white transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-camp-forest mb-2.5">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
