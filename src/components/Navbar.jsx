"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, UserCircle2, Tent, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Camping", href: "#alat" },
  { name: "Pricing", href: "#paket" },
  { name: "Service", href: "#layanan" },
  { name: "Contact", href: "#kontak" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="flex items-center gap-2 group">
            <Tent
              className={`w-6 h-6 transition-colors duration-300 ${
                scrolled ? "text-[#1a2f1b]" : "text-[#1a2f1b]"
              }`}
            />
            <span
              className={`text-xl font-bold italic tracking-tight transition-colors duration-300 ${
                scrolled ? "text-[#1a2f1b]" : "text-[#1a2f1b]"
              }`}
            >
              Gencamp
            </span>
          </Link>
        </motion.div>

        {/* Desktop: Center pill nav */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex items-center bg-white/70 backdrop-blur-xl rounded-full px-2 py-2 shadow-sm border border-black/5"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-black hover:bg-white rounded-full px-5 py-1.5 transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}
        </motion.div>

        {/* Desktop: Right icons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="hidden md:flex items-center gap-2"
        >
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors">
            <Search className="w-5 h-5 text-gray-700" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors">
            <ShoppingBag className="w-5 h-5 text-gray-700" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a2f1b] hover:bg-[#2d5a27] transition-colors">
            <UserCircle2 className="w-5 h-5 text-white" />
          </button>
        </motion.div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-full hover:bg-black/5 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} className="text-gray-800" /> : <Menu size={24} className="text-gray-800" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-black/5 shadow-lg"
          >
            <div className="flex flex-col p-6 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-gray-700 py-3 border-b border-gray-100 hover:text-[#2d5a27] transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="#paket"
                className="mt-4 bg-[#1a2f1b] text-white text-center py-3 rounded-full font-bold hover:bg-[#2d5a27] transition-all"
                onClick={() => setIsOpen(false)}
              >
                Sewa Sekarang
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
