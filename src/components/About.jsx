"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Shield, Sparkles, Truck, MapPin } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Terjamin Aman",
    desc: "Setiap alat dicek & disterilkan sebelum disewakan",
  },
  {
    icon: Sparkles,
    title: "Bersih & Wangi",
    desc: "Standar kebersihan premium untuk kenyamanan Anda",
  },
  {
    icon: Truck,
    title: "Antar Jemput",
    desc: "Layanan antar langsung ke lokasi camping Anda",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function About() {
  return (
    <section id="tentang" className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-card overflow-hidden min-h-[100dvh] flex flex-col justify-center items-center relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col items-center text-center w-full"
        >
          {/* Header */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-widest mb-4">
            <MapPin size={14} />
            Tentang Kami
          </motion.div>
          
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-4 max-w-3xl">
            Kami Percaya Alam Adalah
            <span className="text-muted-foreground block md:inline"> Tempat Terbaik untuk Istirahat.</span>
          </motion.h2>
          
          <motion.p variants={fadeUp} className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mb-8">
            Gencamp hadir sebagai partner petualangan Anda. Kami menyediakan perlengkapan
            camping premium yang bersih, terawat, dan siap pakai — sehingga Anda bisa
            fokus menikmati alam tanpa khawatir soal persiapan.
          </motion.p>

          {/* Image & Cards Container */}
          <motion.div variants={fadeUp} className="relative w-full">
            {/* Cinematic Image */}
            <div className="aspect-[16/10] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-xl border-[6px] md:border-8 border-white ring-1 ring-border/50 relative z-10 group">
              <Image
                src="https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=1280&auto=format&fit=crop"
                alt="Kegiatan camping di hutan dengan perlengkapan Gencamp"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
              
              {/* Optional Floating Stats on Image (Desktop) */}
              <div className="absolute top-6 right-6 md:top-8 md:right-8 glass px-4 py-2 rounded-xl shadow-lg border border-white/20 hidden md:flex flex-col items-center">
                <p className="text-xl font-bold tracking-tight text-white leading-none">1.500+</p>
                <p className="text-[10px] uppercase font-semibold text-white/80 tracking-widest mt-1">Pelanggan Puas</p>
              </div>
            </div>

            {/* Value Props Grid (Overlapping on Desktop) */}
            <div className="relative z-20 w-full px-2 md:px-12 -mt-8 md:-mt-12 mb-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6">
                {values.map((item, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center text-center gap-2 p-4 md:p-5 rounded-2xl bg-card border border-border/70 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mb-1">
                      <item.icon size={18} className="text-primary" />
                    </div>
                    <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
