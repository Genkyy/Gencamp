"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Star, MapPin } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 1.08]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forest"
    >
      {/* Background Image with Parallax */}
      <motion.div style={{ scale }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2000&auto=format&fit=crop"
          alt="Suasana camping dengan tenda di alam terbuka"
          fill
          className="object-cover brightness-[0.5]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ opacity }}
        className="container mx-auto px-6 relative z-10 text-center max-w-4xl"
      >
        {/* Tag */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/70 text-xs font-semibold uppercase tracking-[0.15em] mb-8"
        >
          <MapPin size={14} />
          Partner Petualangan Anda
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-white text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-tight mb-6"
        >
          Camping Jadi Mudah
          <br />
          <span className="text-white/50">&amp; Seru Bersama Gencamp</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-white/60 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Sewa perlengkapan camping premium tanpa ribet. Alat bersih, lengkap,
          dan siap antar — tinggal berangkat petualangan!
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <a
            href="https://wa.me/6281234567890?text=Halo%20Gencamp%2C%20saya%20ingin%20sewa%20alat%20camping"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-white text-forest rounded-full font-semibold text-base hover:scale-[1.03] transition-transform flex items-center gap-3 group shadow-lg"
          >
            Sewa Sekarang
            <div className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform">
              <ArrowRight size={14} />
            </div>
          </a>
          <a
            href="#produk"
            className="px-8 py-4 text-white/80 rounded-full font-semibold text-base border border-white/20 hover:bg-white/10 transition-all"
          >
            Lihat Perlengkapan
          </a>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-6 pt-6 border-t border-white/10 max-w-sm mx-auto"
        >
          <div className="flex gap-0.5 text-accent">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} size={14} className="fill-accent text-accent" />
            ))}
          </div>
          <div className="w-px h-4 bg-white/20" />
          <p className="text-white/40 text-xs font-medium">
            1.500+ Pelanggan Puas
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-white/50 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
