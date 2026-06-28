"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Tent, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { name: "Tentang", href: "#tentang" },
  { name: "Produk", href: "#produk" },
  { name: "Paket", href: "#paket" },
  { name: "Layanan", href: "#layanan" },
  { name: "Galeri", href: "#galeri" },
  { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 transition-all duration-500">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`flex items-center justify-between gap-6 px-5 py-2.5 rounded-full border transition-all duration-500 w-full max-w-5xl ${
          isScrolled
            ? "bg-card/80 backdrop-blur-xl border-border shadow-lg"
            : "bg-white/10 border-white/10 backdrop-blur-sm"
        }`}
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-12">
            <Tent className="w-4 h-4" />
          </div>
          <span
            className={`text-lg font-bold tracking-tight transition-colors duration-500 ${
              isScrolled ? "text-foreground" : "text-white"
            }`}
          >
            Gencamp
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                isScrolled
                  ? "text-muted-foreground hover:text-primary hover:bg-secondary"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className={`py-2.5 px-6 text-sm font-semibold rounded-full transition-all duration-300 ${
              isScrolled
                ? "bg-primary text-white hover:opacity-90"
                : "bg-white text-forest hover:bg-white/90"
            }`}
          >
            Sewa Sekarang
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden p-2 rounded-full transition-colors ${
            isScrolled
              ? "text-foreground hover:bg-secondary"
              : "text-white hover:bg-white/10"
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl lg:hidden p-8 pt-28"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-semibold tracking-tight text-foreground hover:text-primary py-3 px-4 rounded-2xl hover:bg-secondary flex items-center justify-between group transition-all"
                >
                  {link.name}
                  <ArrowRight
                    size={20}
                    className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-muted-foreground"
                  />
                </Link>
              ))}
              <div className="mt-8 pt-6 border-t border-border">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full text-center block"
                >
                  Sewa Sekarang
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
