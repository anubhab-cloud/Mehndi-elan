"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const LEFT_NAV = [
  { label: "HOME", href: "/" },
  { label: "GALLERY", href: "/gallery" },
  { label: "SERVICES", href: "/services" },
];

const RIGHT_NAV = [
  { label: "PACKAGES", href: "/packages" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const ALL_NAV = [...LEFT_NAV, ...RIGHT_NAV, { label: "BOOK NOW", href: "/booking" }];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8DFC8]/80 shadow-sm">
      <nav
        className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4"
        aria-label="Main Navigation"
      >
        {/* ── Left Nav Links ───────────────────────── */}
        <div className="hidden lg:flex flex-1 items-center gap-7 text-xs font-serif font-medium tracking-[0.2em] uppercase">
          {LEFT_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors relative py-1 ${
                isActive(item.href)
                  ? "text-[#4A1020] font-bold"
                  : "text-[#5C4538] hover:text-[#4A1020]"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C] rounded-full"
                />
              )}
            </Link>
          ))}
        </div>

        {/* ── Center Logo ──────────────────────────── */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <Image
            src="/images/logo.png"
            alt="Mehndi Élan Logo"
            width={44}
            height={36}
            className="object-contain transition-transform duration-300 group-hover:scale-105"
            priority
          />
          <span className="lg:hidden font-display text-base font-semibold tracking-wider text-[#4A1020]">
            Mehndi Élan
          </span>
        </Link>

        {/* ── Right Nav Links + CTA ────────────────── */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-7 text-xs font-serif font-medium tracking-[0.2em] uppercase">
          {RIGHT_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors relative py-1 ${
                isActive(item.href)
                  ? "text-[#4A1020] font-bold"
                  : "text-[#5C4538] hover:text-[#4A1020]"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A84C] rounded-full"
                />
              )}
            </Link>
          ))}
          <Link
            href="/booking"
            className={`px-4 py-2 rounded-full text-[11px] font-body font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
              isActive("/booking")
                ? "bg-[#6B1D2A] text-[#E8C86D] shadow-maroon"
                : "bg-[#4A1020] text-[#E8C86D] hover:bg-[#6B1D2A] shadow-sm hover:-translate-y-0.5"
            }`}
          >
            Book Now
          </Link>
        </div>

        {/* ── Mobile Actions ───────────────────────── */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/booking"
            className="px-3.5 py-1.5 rounded-full text-[11px] font-body font-semibold tracking-[0.12em] uppercase bg-[#4A1020] text-[#E8C86D]"
          >
            Book
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-[#4A1020] p-2 rounded-lg hover:bg-[#F5EDE0]/70 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-[#FDFBF7] border-b border-[#E8DFC8]"
          >
            <div className="px-6 py-5 flex flex-col gap-3 text-xs font-serif font-medium tracking-[0.2em] uppercase">
              {ALL_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 border-b border-[#E8DFC8]/60 last:border-0 transition-colors ${
                    isActive(item.href) ? "text-[#4A1020] font-bold" : "text-[#5C4538]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
