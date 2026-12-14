/**
 * Data galeri & video reels — teks disalin dari frame Figma
 * "Fasilitas & Galeri Theo Camp".
 */

export const galleryCategories = ["Semua", "Glamping", "Suasana Malam", "Aktivitas", "Pemandangan"];

export const galleryItems = [
  {
    id: 1,
    category: "Pemandangan",
    title: "Sunset Emas di Atas Bukit Theo Camp",
    description: "Siluet megah puncak Gunung Salak saat petang hari menjelang malam.",
    image: "/images/gallery-sunset-salak.jpg",
  },
  {
    id: 2,
    category: "Glamping",
    title: "Deretan Tenda Dome Kavling 1 - 4",
    description: "Kavling bertingkat dengan rumput hijau segar dan akses mobil terdekat.",
    image: "/images/gallery-tenda-rapi.jpg",
  },
  {
    id: 3,
    category: "Aktivitas",
    title: "Hangatnya Api Unggun Bersama",
    description: "Momen kebersamaan keluarga dan teman di area amfiteater batu alam.",
    image: "/images/gallery-api-unggun.jpg",
  },
  {
    id: 4,
    category: "Glamping",
    title: "Interior Kasur & Estetika Tenda",
    description: "Tidur pulas di udara sejuk 21°C dengan kasur empuk dan perlengkapan bersih.",
    image: "/images/gallery-interior-glamping.jpg",
  },
  {
    id: 5,
    category: "Suasana Malam",
    title: "Gemerlap City Light Bogor",
    description: "Pemandangan hamparan lampu kota yang memukau langsung dari depan tenda.",
    image: "/images/gallery-city-lights.jpg",
  },
  {
    id: 6,
    category: "Aktivitas",
    title: "Ritual Kopi Pagi & Kabut Sejuk",
    description: "Menyeruput seduhan kopi hangat saat embun dan kabut segar menyelimuti lereng.",
    image: "/images/gallery-kopi-kabut.jpg",
  },
];

/**
 * Video reels. Figma hanya berisi gambar thumbnail — file video / link
 * (YouTube, Instagram, dsb.) BELUM tersedia, jadi `videoUrl` masih null.
 */
export const videoReels = [
  {
    id: "reel-1",
    label: "Reel 1",
    duration: "0:45",
    title: "A Day at Theo Camp (Kabut Pagi & Camping)",
    description:
      "Cuplikan suasana autentik bangun pagi dengan kicau burung dan pemandangan lembah segar.",
    views: "4.8k ditonton",
    thumbnail: "/images/reel-1.jpg",
    videoUrl: null,
  },
  {
    id: "reel-2",
    label: "Reel 2",
    duration: "0:30",
    title: "City Lights Night View & Bonfire Acoustic",
    description:
      "Kehangatan api unggun ditemani gitar akustik santai berlatar lampu kota sejauh mata memandang.",
    views: "6.2k ditonton",
    thumbnail: "/images/reel-2.jpg",
    videoUrl: null,
  },
  {
    id: "reel-3",
    label: "Reel 3",
    duration: "1:15",
    title: "Tour Akses Jalan & Area Parkir Mobil",
    description:
      "Panduan video visual kondisi jalan dari Cipelang hingga masuk langsung ke parkiran sisi camping.",
    views: "8.1k ditonton",
    thumbnail: "/images/reel-3.jpg",
    videoUrl: null,
  },
];
