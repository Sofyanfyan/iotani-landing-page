"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Produk", href: "#produk" },
  { label: "Teknologi IoT", href: "#teknologi" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Cara Pesan", href: "#cara-pesan" },
  { label: "Kontak", href: "#kontak" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-primary/10 shadow-sm">
      <div className="flex justify-between items-center max-w-[1280px] mx-auto px-5 md:px-16 py-4">
        {/* Logo */}
        <a href="#beranda" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="IOTANI Logo"
            width={40}
            height={40}
            className="h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold tracking-wide transition-colors ${
                i === 0
                  ? "text-primary font-bold border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <button className="bg-secondary-container text-inverse-surface px-6 py-2 rounded-full text-sm font-semibold hover:bg-secondary-fixed-dim transition-colors shadow-sm hidden md:block">
          Pesan Sekarang
        </button>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-md border-t border-primary/10">
          <div className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-3 text-sm font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button className="mt-2 bg-secondary-container text-inverse-surface px-6 py-3 rounded-full text-sm font-semibold">
              Pesan Sekarang
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
