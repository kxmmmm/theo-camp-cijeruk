/**
 * Data halaman Fasilitas — teks disalin dari frame Figma
 * "Fasilitas & Galeri Theo Camp".
 */

// 4 statistik ringkas di bawah judul halaman
export const facilityStats = [
  { label: "Elevasi", value: "780 MDPL", icon: "Mountain" },
  { label: "Panorama", value: "Gn. Salak", icon: "Sunrise" },
  { label: "Mata Air", value: "Air Bersih Alami", icon: "Droplets" },
  { label: "Energi", value: "Listrik 24/7", icon: "Zap" },
];

// 6 kartu "Fasilitas Unggulan Campsite"
export const facilities = [
  {
    id: "glamping-vip",
    icon: "Tent",
    category: "Kenyamanan Maksimal",
    title: "Area Tenda & Glamping VIP",
    description:
      "Dirancang luas dengan drainase alami berpasir batu dan kontur datar untuk stabilitas tenda optimal.",
    points: [
      "Stopkontak 24/7 terlindung di setiap kavling tenda.",
      "Matras empuk tebal 15cm dengan bantal dan selimut hangat.",
      "Pencahayaan warm white hemat daya dan estetis di malam hari.",
    ],
    metaLabel: "KETERSEDIAAN",
    metaValue: "Tersedia di Kavling 1 - 8",
  },
  {
    id: "sanitasi",
    icon: "ShowerHead",
    category: "Sanitasi Higienis",
    title: "Toilet Bersih & Air Hangat",
    description:
      "Toilet berstandar hotel pegunungan yang bersih, tidak licin, dan terawat sepanjang waktu.",
    points: [
      "Sanitasi modern terpisah antara pria dan wanita.",
      "Shower air panas stabil dari water heater otomatis.",
      "Wastafel cermin, sabun biodegradable, dan tisu tersedia.",
    ],
    metaLabel: "JARAK LOKASI",
    metaValue: "15m dari Kavling 5-8",
  },
  {
    id: "bonfire",
    icon: "Flame",
    category: "Sosial & Hangat",
    title: "Community Space & Bonfire",
    description:
      "Pusat interaksi terbuka dengan amfiteater batu alam menghadap lembah lampu kota Cijeruk.",
    points: [
      "Tungku api unggun melingkar gratis dinyalakan tiap malam.",
      "Penyewaan set pemanggang BBQ dan arang kelapa berkualitas.",
      "Tempat kumpul santai dengan akustik natural dan bebas polusi.",
    ],
    metaLabel: "WAKTU OPERASIONAL",
    metaValue: "18:00 - 23:00 WIB",
  },
  {
    id: "dapur",
    icon: "Coffee",
    category: "Self Service",
    title: "Dapur Bersama & Kopi",
    description:
      "Fasilitas dapur terbuka semi-shelter untuk memasak praktis dan menyeduh minuman hangat.",
    points: [
      "Kompor portabel, wajan masak, dan teko air panas siap pakai.",
      "Sink cuci piring stainless steel dengan air pegunungan dingin.",
      "Station manual brew untuk seduh kopi Robusta Bogor khas Cipelang.",
    ],
    metaLabel: "AKSESIBILITAS",
    metaValue: "Buka 24 Jam Bebas",
  },
  {
    id: "parkir-ranger",
    icon: "ShieldCheck",
    category: "Aman & Nyaman",
    title: "Parkir Luas & Ranger 24 Jam",
    description:
      "Area parkir tepat berdampingan dengan kavling tenda sesuai denah tapak, tanpa trekking berat.",
    points: [
      "Akses mobil langsung di samping kavling 1-4 (merujuk denah).",
      "Pos jaga ranger Theo Camp piket malam & pantauan CCTV parkir.",
      "Gerbang portal terkontrol dengan bantuan parkir valet darurat.",
    ],
    metaLabel: "KAPASITAS MAKSIMAL",
    metaValue: "12 Mobil & 25 Motor",
  },
  {
    id: "chill-spot",
    icon: "Camera",
    category: "Foto & Relaksasi",
    title: "Chill Spot & Hammock Deck",
    description:
      "Sudut santai di sela rimbun pinus untuk membaca buku, rebahan, atau berburu pemandangan kabut.",
    points: [
      "Bean bag deck kayu menghadap langsung panorama lembah Bogor.",
      "Hammock anyam kuat terpasang di barisan pepohonan rindang.",
      "Spot foto golden hour berlatar siluet puncak Gunung Salak.",
    ],
    metaLabel: "ORIENTASI PANDANG",
    metaValue: "360° Sudut Terbuka",
  },
];
