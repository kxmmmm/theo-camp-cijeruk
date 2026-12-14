# Theo Camp Cijeruk — Website Next.js

Website perkemahan & glamping modern di kaki Gunung Salak, Cijeruk, Bogor. Diimplementasikan menggunakan **Next.js 14 (App Router)**, **React**, **JavaScript**, dan **Tailwind CSS** berdasarkan desain resmi Figma.

---

## 🌟 Fitur Utama & Struktur Halaman

1. **Beranda (`/`)**
   - Hero Section dengan status cuaca, elevasi 780m DPL, dan widget pencarian kavling cepat.
   - 4 Pilar Keunggulan (Akses mobil samping kavling, kontur terasering privasi, sanitasi air hangat 24 jam, view city light).
   - 3 Kartu Akomodasi Unggulan (Glamping Safari Riverside, Tenda Dome Family, Campervan Pitch).
   - Blueprint denah tapak perkemahan & ringkasan zona Upper/Lower deck.
   - 6 Fasilitas standar perkemahan & 3 atraksi alam terdekat (Curug Cijeruk, Kebun Durian, Pine Forest).
   - Banner promo diskon 15% weekday dengan voucher `THEONATURE`.
   - Galeri foto Bento 5 momen & kotak bantuan cek status booking.

2. **Reservasi & Peta Interaktif (`/reservasi`)**
   - Pita filter tanggal check-in/out, tipe kavling (Semua, Glamping, Tenda Dome), toggle hanya tersedia, dan legenda status.
   - Peta interaktif SVG denah kontur perkemahan lereng G. Salak dengan sungai alami dan pin nomor kavling 1–8 live occupancy.
   - Daftar kartu kavling 1–8 untuk akses cepat.
   - Sidebar rincian pemesanan sticky: kalkulasi tarif, dimensi tapak 6×8m, kalender ketersediaan pekan ini, checklist add-ons (Kayu bakar, kompor gas, sleeping bag, alat BBQ), dan konfirmasi booking.

3. **Fasilitas & Galeri (`/fasilitas`)**
   - Header elevasi 780 MDPL, panorama Gn. Salak, mata air alami, dan listrik 24/7.
   - Grid 6 kartu fasilitas berstandar hotel pegunungan.
   - Galeri foto interaktif client-side dengan tombol tab filter kategori (Semua, Glamping, Suasana Malam, Aktivitas, Pemandangan).
   - 3 kartu video reels vertikal (durasi 0:45, 0:30, 1:15) dan jumlah views.
   - Banner penataan resmi lapangan & Call-to-Action banner hijau hutan (#1B4332).

4. **Cek Reservasi & E-Tiket (`/cek-reservasi`)**
   - Tombol toggle 2 tampilan (*Form Booking & Pembayaran* ↔ *E-Tiket & Bukti Reservasi*) serta form pencarian kode booking.
   - **Form Booking & Pembayaran**: Stepper 4 langkah, countdown timer 15 menit, data diri pemesan, data kendaraan/plat nomor, checklist add-ons, skema bayar (DP 50% vs Lunas 100%), dan instruksi QRIS Dinamis otomatis.
   - **E-Tiket & Bukti Reservasi**: Kartu pass resmi (*Official Camping Pass*), barcode QR code check-in ranger, rincian pembayaran, tombol cetak/wallet/WhatsApp, peta tapak mini Kavling #08, rute navigasi 25 menit dari tol Bocimi, kontak ranger, dan SOP jam tenang 22:00.

5. **Kontak & Layanan Ranger (`/kontak`)**
   - Status chip SLA balasan < 5 menit, ranger standby 24/7, dan verifikasi WhatsApp.
   - 3 Jalur WhatsApp khusus: Admin Booking (Kak Nita & Kak Rama), Ranger Lapangan (Pak Dadang & Tim Cipelang), dan Hotline Darurat/Evakuasi.
   - Generator format pesan WhatsApp otomatis dengan pilihan 4 topik, nama, tanggal, kavling, peserta, preview live, dan tombol copy/kirim.
   - Foto suasana pos resepsionis & kotak Live Radar kondisi terkini.
   - Akordion FAQ (pertanyaan umum seputar sinyal 4G, check-in larut malam, batas hold slot).
   - Banner koordinat lokasi fisik & tombol navigasi Google Maps.

---

## 📁 Struktur Direktori Project

```text
├── public/
│   └── images/               # 27 asset gambar asli hasil ekstraksi Figma
│       ├── logo.png
│       ├── qr-code.png
│       ├── tenda-safari-riverside.jpg
│       ├── tenda-dome-family.jpg
│       ├── campervan-pitch-meadow.jpg
│       ├── kavling-detail-08.jpg
│       ├── satellite-layout-preview.jpg
│       ├── kontak-atmosphere.jpg
│       └── ...
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── layout.js         # Root Layout (Navbar & Footer global)
│   │   ├── page.js           # Halaman Beranda (1)
│   │   ├── globals.css       # Tailwind & CSS Variables font Outfit & Plus Jakarta Sans
│   │   ├── reservasi/
│   │   │   └── page.js       # Halaman Reservasi & Peta (2)
│   │   ├── fasilitas/
│   │   │   └── page.js       # Halaman Fasilitas & Galeri (3)
│   │   ├── cek-reservasi/
│   │   │   └── page.js       # Halaman Cek Reservasi & E-Tiket (4)
│   │   └── kontak/
│   │       └── page.js       # Halaman Kontak WhatsApp & Pos Ranger (5)
│   ├── components/
│   │   ├── common/           # Reusable components (Navbar, Footer, Button, Badge, Breadcrumb)
│   │   ├── home/             # 9 subkomponen modular halaman Beranda
│   │   ├── reservasi/        # 5 subkomponen modular peta & pemesanan
│   │   ├── fasilitas/        # 7 subkomponen modular fasilitas & galeri media
│   │   ├── cek-reservasi/    # 6 subkomponen modular stepper, form, sidebar, e-tiket, guide
│   │   └── kontak/           # 5 subkomponen modular hero, saluran WA, generator, FAQ, map
│   ├── data/                 # Dataset terstruktur (campsiteData, facilities, gallery, faq, navigation)
│   └── lib/                  # Utility formatters (Rupiah, tanggal, tautan WhatsApp)
├── jsconfig.json             # Path alias `@/*` mengarah ke `./src/*`
├── package.json              # Konfigurasi dependensi project
├── postcss.config.js         # Konfigurasi PostCSS
├── tailwind.config.js        # Color palette Theo Camp, typography, spacing, shadows
└── README.md
```

---

## 🚀 Cara Menjalankan Project di Komputer Anda

### 1. Prasyarat
Pastikan Anda sudah menginstal **Node.js** (versi 18.17 atau lebih baru) di komputer Anda. Anda bisa memeriksanya di terminal / command prompt:
```bash
node -v
```

### 2. Ekstrak & Masuk ke Folder Project
Ekstrak file `theo-camp-cijeruk-nextjs.zip`, buka terminal atau VS Code, lalu masuk ke folder project:
```bash
cd theo-camp-cijeruk-nextjs
```

### 3. Install Dependensi
Jalankan perintah berikut untuk menginstal seluruh package yang dibutuhkan:
```bash
npm install
```

### 4. Jalankan Development Server
Setelah instalasi selesai, jalankan server pengembangan lokal:
```bash
npm run dev
```

### 5. Buka di Browser
Buka browser favorit Anda dan akses:
```
http://localhost:3000
```

### 6. Build untuk Production (Opsional)
Untuk menguji performa production atau mendeploy ke Vercel / hosting:
```bash
npm run build
npm run start
```

---

## 🎨 Design System & Palette Warna

- **Camp Forest (Primary)**: `#012D1D`
- **Camp Dark (Deep Forest)**: `#002114`
- **Camp Green**: `#065F46` / Hover `#047857`
- **Camp Mint (Accent)**: `#10B981` / Light `#D1FAE5`
- **Camp Gray (Background)**: `#F9F9FB` / Light `#F3F3F6`
- **Camp Amber**: `#F59E0B`
- **Typography**: `Outfit` (Headings & Display), `Plus Jakarta Sans` (Body text), `JetBrains Mono` (Kode, angka plot & timer)

---

© 2025 Theo Camp Cijeruk • Bogor, Jawa Barat.
