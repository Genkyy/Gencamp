"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { useRef } from "react";

const avatars = [
  "https://i.pravatar.cc/100?u=hero1",
  "https://i.pravatar.cc/100?u=hero2",
  "https://i.pravatar.cc/100?u=hero3",
  "https://i.pravatar.cc/100?u=hero4",
];

const socialLinks = [
  { icon: FaFacebook, href: "#", label: "Facebook" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 80]);
  const textY = useTransform(scrollY, [0, 600], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[680px] max-h-[1000px] flex flex-col overflow-hidden bg-[#e8ede5]"
    >
      {/* ─── Background Image with Parallax ─── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 scale-[1.03] origin-center"
      >
        <Image
          src="/images/hero.jpg"
          alt="Gencamp - Camping di alam bebas"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Reduced top gradient to make it less "foggy" */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent" />
        {/* Subtle bottom vignette for better text contrast if needed */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </motion.div>

      {/* ─── Main Content ─── */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-16 pt-41"
      >
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-[2.8rem] lg:text-5xl font-extrabold text-[#111] max-w-3xl leading-[1.25] text-center"
          style={{ letterSpacing: "-0.025em" }}
        >
          Jalani Petualanganmu dengan Perlengkapan Camping Terbaik
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-3 text-sm sm:text-base text-black-100 max-w-lg leading-relaxed"
        >
          Temukan semua kebutuhan untuk petualangan outdoor berikutnya.
          Dari tenda berkualitas hingga sleeping bag dan peralatan masak lengkap.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-5"
        >
          <a
            href="#alat"
            className="inline-flex items-center bg-[#1a1a1a] hover:bg-[#2d5a27] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl"
          >
            Mulai Sewa
          </a>
        </motion.div>
      </motion.div>

      {/* ─── Bottom Left: Happy Customers ─── */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute bottom-13 left-30 z-20 flex flex-col items-start gap-2"
      >
        {/* Stacked Avatars */}
        <div className="flex -space-x-3">
          {avatars.map((src, i) => (
            <div
              key={i}
              className="w-9 h-9 rounded-full border-2 border-white overflow-hidden shadow-md"
            >
              <img src={src} alt={`Customer ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        {/* Label */}
        <div className="text-left">
          <p className="text-[13px] font-bold text-[#C7C7C7]">1.500 + Happy</p>
          <p className="text-[13px] font-bold text-[#C7C7C7]">Customers</p>
        </div>
      </motion.div>

      {/* ─── Bottom Right: Know More button ─── */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className="absolute bottom-8 right-20 z-20"
      >
        <a
          href="#tentang"
          className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-lg hover:bg-white text-[#1a1a1a] text-sm font-semibold px-5 py-2.5 rounded-full border border-black/10 shadow-lg transition-all duration-300 hover:scale-105"
        >
          Know more
        </a>
      </motion.div>

      {/* ─── Right Side: Social Icons ─── */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col items-center gap-5"
      >
        {/* Vertical line */}
        <div className="w-[1px] h-16 bg-gray-200/40" />
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            className="w-18 h-3 flex items-center justify-center text-[#FFFFFF]/190 hover:text-[#1a1a1a] transition-all hover:scale-110 duration-200"
          >
            <Icon size={17} />
          </a>
        ))}
      </motion.div>
    </section>
  );
}
