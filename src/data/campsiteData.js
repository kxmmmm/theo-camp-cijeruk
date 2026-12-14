/**
 * Data kavling Theo Camp — disalin dari frame Figma
 * "Peta Interaktif Campsite & Detail Kavling".
 *
 * Nilai `null` berarti informasi tersebut TIDAK tersedia di desain Figma
 * (misalnya harga kavling yang sedang terisi). Komponen akan menampilkan
 * `note` sebagai gantinya.
 *
 * status: "available" | "booked" | "pending" | "maintenance"
 */
export const kavlingList = [
  {
    id: "K-01",
    number: "01",
    name: "Glamping Riverside",
    type: "Glamping",
    capacity: "4 Orang",
    price: 550000,
    status: "available",
    note: null,
    position: { x: 22, y: 35 },
    image: "/images/tenda-safari-riverside.jpg",
  },
  {
    id: "K-02",
    number: "02",
    name: "Dome Tent Deluxe",
    type: "Dome",
    capacity: null,
    price: null,
    status: "booked",
    note: "Terisi: Bpk. Hendra S.",
    position: { x: 38, y: 32 },
    image: "/images/tenda-dome-family.jpg",
  },
  {
    id: "K-03",
    number: "03",
    name: "Tenda Dome Riverside",
    type: "Dome",
    capacity: "3 Orang",
    price: 400000,
    status: "available",
    note: null,
    position: { x: 55, y: 38 },
    image: "/images/tenda-dome-family.jpg",
  },
  {
    id: "K-04",
    number: "04",
    name: "Riverside Glamping",
    type: "Glamping",
    capacity: null,
    price: null,
    status: "pending",
    note: "Sisa 07:42 menit untuk bayar",
    position: { x: 72, y: 42 },
    image: "/images/tenda-safari-riverside.jpg",
  },
  {
    id: "K-05",
    number: "05",
    name: "Glamping Tent Pine",
    type: "Glamping",
    capacity: "4 Orang",
    price: 500000,
    status: "available",
    note: null,
    position: { x: 28, y: 65 },
    image: "/images/gallery-tenda-rapi.jpg",
  },
  {
    id: "K-06",
    number: "06",
    name: "Dalam Perawatan",
    type: null, // tipe tidak disebutkan di Figma
    capacity: null,
    price: null,
    status: "maintenance",
    note: "Pembersihan & Drainage",
    position: { x: 45, y: 68 },
    image: "/images/campervan-pitch-meadow.jpg",
  },
  {
    id: "K-07",
    number: "07",
    name: "Dome Tent Riverside",
    type: "Dome",
    capacity: null,
    price: null,
    status: "booked",
    note: "Terisi Penuh",
    position: { x: 62, y: 65 },
    image: "/images/tenda-dome-family.jpg",
  },
  {
    id: "K-08",
    number: "08",
    name: "Riverside Premium Suite",
    sector: "PRIME RIVERFRONT SECTOR",
    type: null, // tipe (Dome/Glamping) tidak disebutkan di Figma
    capacity: "Maks. 4 Orang",
    price: 650000,
    status: "available",
    note: "Bibir Sungai",
    badge: "FAVORIT RIVERFRONT",
    plotSize: "6 x 8 Meter",
    highlights: [
      "Listrik 24 Jam di tapak",
      "Toilet dekat (15 meter)",
      "Tepat di bibir sungai",
      "View Gunung Salak",
    ],
    accessNote: "Akses bongkar muat mobil sangat dekat (hanya 20 meter).",
    position: { x: 80, y: 58 },
    image: "/images/kavling-detail-08.jpg",
  },
];

export const statusLabels = {
  available: "TERSEDIA",
  booked: "TERISI",
  pending: "MENUNGGU",
  maintenance: "MAINTENANCE",
};

/** Add-on sesuai panel "TAMBAHAN OPSIONAL (ADD-ONS)" di Figma. */
export const addOnsList = [
  {
    id: "addon-kayu-bakar",
    name: "Paket Kayu Bakar Kering",
    price: 50000,
    description: "1 ikat kayu pinus & starter api",
  },
  {
    id: "addon-bbq",
    name: "Set Alat Masak BBQ Grill",
    price: 85000,
    description: "Pemanggang, capitan & arang briket",
  },
];
