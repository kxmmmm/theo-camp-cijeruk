import { Plus_Jakarta_Sans, Outfit, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Theo Camp Cijeruk | Camping & Glamping Asri di Kaki Gunung Salak",
  description:
    "Campsite asri privat berlatar hutan pinus berkabut dan gemercik aliran sungai jernih di Cipelang, Cijeruk, Bogor. Dilengkapi akses mobil mudah, kavling bertingkat, dan fasilitas sanitasi air hangat 24 jam.",
  keywords: "Theo Camp, Camping Cijeruk, Glamping Bogor, Gunung Salak, Campervan Bogor",
  icons: {
    icon: "/images/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${outfit.variable} ${mono.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-gray-900">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
