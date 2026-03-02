"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ArrowRight, Mountain, Compass, Tent, Sparkles } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  const floatAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden bg-forest">
      {/* Dynamic Background */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-forest/10 via-forest/40 to-forest z-10" />
        <Image
          src="/images/aesthetic_hero_bg.png"
          alt="Atmospheric Camping"
          fill
          className="object-cover opacity-80"
          priority
        />
      </motion.div>

      {/* Animated Elements Layer */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <motion.div 
          animate={floatAnimation}
          className="absolute top-20 right-[15%] text-accent/30 blur-sm"
        >
          <Mountain size={120} />
        </motion.div>
        
        <motion.div 
          animate={{ ...floatAnimation, rotate: 360 }}
          transition={{ ...floatAnimation.transition, duration: 20 }}
          className="absolute bottom-40 left-[10%] text-primary/40 blur-[2px]"
        >
          <Compass size={80} />
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0], x: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-1/3 left-1/4 text-sand/20"
        >
          <Tent size={40} />
        </motion.div>

        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
      </div>

      <div className="container relative z-20 px-6 mx-auto">
        <div className="flex flex-col items-center text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="group relative mb-8"
          >
            <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full group-hover:bg-accent/40 transition-all" />
            <div className="relative bg-white/5 backdrop-blur-2xl border border-white/20 px-6 py-2 rounded-full flex items-center gap-3 shadow-2xl">
              <span className="flex h-2 w-2 rounded-full bg-accent animate-ping" />
              <span className="text-sand font-black text-xs tracking-widest uppercase flex items-center gap-2">
                <MapPin size={14} className="text-secondary" />
                No. 1 Gen Z Outdoor Partner
              </span>
            </div>
          </motion.div>

          {/* Main Title with Glass Container */}
          <div className="relative max-w-5xl">
             <motion.div
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.2 }}
               className="relative z-10"
             >
                <h1 className="text-6xl md:text-9xl font-black text-white leading-none tracking-tighter mb-6 uppercase">
                  Camping <br />
                  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent via-white to-accent drop-shadow-[0_0_30px_rgba(212,163,115,0.3)]">
                    REIMAGINED
                  </span>
                </h1>
             </motion.div>

             {/* Secondary Title Overlay (Minimalist Style) */}
             <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="absolute -top-10 -right-4 md:-right-20 text-white/5 text-9xl font-black select-none pointer-events-none uppercase tracking-widest"
             >
               Gencamp
             </motion.p>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-sand/70 max-w-2xl mb-12 font-medium leading-relaxed"
          >
            Bukan sekadar sewa alat, tapi gaya hidup outdoor yang estetik. 
            Petualangan seru tanpa ribet, khusus buat kalian yang berjiwa bebas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <a
              href="#alat"
              className="group relative overflow-hidden bg-primary text-white px-10 py-5 rounded-full font-black text-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(45,90,39,0.3)] hover:shadow-primary/50"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <span>Cek Alat Estetik</span>
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </a>
            
            <a
              href="#tentang"
              className="group bg-white/5 backdrop-blur-xl border-2 border-white/10 hover:border-accent/40 text-white px-10 py-5 rounded-full font-black text-xl flex items-center justify-center transition-all hover:bg-white/10"
            >
              <span className="group-hover:text-accent transition-colors">Visi Kami</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Modern Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4 group cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <div className="h-20 w-[2px] bg-gradient-to-b from-accent to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
        <span className="text-[10px] font-black tracking-[0.3em] uppercase text-accent group-hover:text-white transition-colors">Keep Exploring</span>
      </motion.div>

      {/* Decorative Corner Glow */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/30 blur-[100px] rounded-full" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
    </section>
  );
}
