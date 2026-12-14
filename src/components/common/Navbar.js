"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, CloudSun, CalendarCheck, PhoneCall } from "lucide-react";
import { navigationLinks, siteConfig } from "@/data/navigation";
import Button from "./Button";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-camp-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[84px] md:h-[92px]">
          
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-11 h-11 md:w-12 md:h-12 rounded-xl overflow-hidden shadow-xs border border-emerald-100 group-hover:scale-105 transition-transform duration-200">
              <Image
                src="/images/logo.png"
                alt="Logo Theo Camp Cijeruk"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-base md:text-lg text-camp-forest leading-tight tracking-tight">
                Theo Camp
              </span>
              <span className="text-xs font-semibold text-camp-green tracking-wide">
                Cijeruk • Bogor
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    active
                      ? "text-camp-green font-bold bg-emerald-50/70"
                      : "text-gray-600 hover:text-camp-green hover:bg-gray-50"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-camp-green rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Trailing Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Weather / Elevation Widget from Figma */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gray-100/90 border border-gray-200/60 text-gray-700 text-xs">
              <CloudSun className="w-4 h-4 text-emerald-700 shrink-0" />
              <div className="leading-tight">
                <span className="font-bold text-camp-forest">780m DPL</span>
                <span className="text-gray-500"> • 21°C Sejuk</span>
              </div>
            </div>

            {/* Quick CTA */}
            <Button
              href="/reservasi"
              variant="primary"
              size="md"
              icon={CalendarCheck}
            >
              Pilih Kavling
            </Button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              href="/reservasi"
              variant="primary"
              size="sm"
              className="md:hidden text-xs px-2.5 py-1.5"
            >
              Pesan
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none"
              aria-label="Buka menu navigasi"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-camp-forest" />
              ) : (
                <Menu className="w-6 h-6 text-camp-forest" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between px-3 py-2 bg-emerald-50 rounded-xl mb-3 text-xs text-camp-forest">
            <div className="flex items-center gap-2">
              <CloudSun className="w-4 h-4 text-camp-green" />
              <span>Ketinggian 780m DPL</span>
            </div>
            <span className="font-bold text-camp-green">Suhu 21°C Sejuk</span>
          </div>

          <div className="space-y-1">
            {navigationLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-camp-green text-white font-bold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="text-xs bg-white/20 px-2 py-0.5 rounded-md">Aktif</span>}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-gray-100 space-y-2">
            <Button
              href="/reservasi"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
              icon={CalendarCheck}
            >
              Pilih Kavling & Tanggal
            </Button>
            <Button
              href={`https://wa.me/${siteConfig.adminPhoneRaw}`}
              variant="outline"
              size="md"
              className="w-full text-xs"
              target="_blank"
              rel="noopener noreferrer"
              icon={PhoneCall}
            >
              WhatsApp Ranger Pos
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
