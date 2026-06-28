"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    title: "Pemasangan Tenda",
    desc: "Tim profesional akan menyiapkan tenda Anda. Anda tinggal datang dan beristirahat tanpa lelah memaku pasak.",
    features: [
      "Setup tepat waktu",
      "Pengecekan keamanan",
      "Bongkar saat selesai",
    ],
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Guide Petualangan",
    desc: "Panduan ahli untuk pengalaman aman dan terarah. Cocok untuk pendaki pemula atau keluarga.",
    features: [
      "Guide bersertifikat",
      "Briefing keselamatan",
      "Pendampingan rute",
    ],
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Dokumentasi Drone",
    desc: "Abadikan momen dengan foto udara kelas atas. Bebaskan diri dari repotnya memegang kamera.",
    features: [
      "Foto & video 4K",
      "Pilot Drone berlisensi",
      "Highlight reels pendek",
    ],
    image:
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-20 lg:py-28 px-6 md:px-12 lg:px-20 bg-background relative overflow-hidden flex flex-col justify-center">
      
      {/* Container limits max width for compactness */}
      <div className="container mx-auto max-w-6xl relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
           
           {/* LEFT COLUMN: Sticky Header (Mirrors Products.jsx Sidebar) */}
           <div className="w-full lg:w-5/12 shrink-0 lg:sticky lg:top-32 text-center lg:text-left">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4"
              >
                🛠️ Layanan Tambahan
              </motion.span>
              
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-4"
              >
                Fokus Nikmati <br className="hidden lg:block"/>
                <span className="text-muted-foreground">Alamnya.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 lg:mb-8 mx-auto lg:mx-0 max-w-sm"
              >
                Tinggalkan hal teknis kepada kami. Dari bongkar pasang tenda hingga dokumentasi estetik, kami siap membantu Anda.
              </motion.p>
              
              <motion.a 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-foreground text-background rounded-full font-bold text-sm hover:bg-primary transition-colors shadow-lg shadow-foreground/20 group mx-auto lg:mx-0"
              >
                Konsultasi Sekarang 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
           </div>

           {/* RIGHT COLUMN: Compact Horizontal Cards */}
           <div className="w-full lg:w-7/12 flex flex-col gap-5">
              {services.map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="group flex flex-col sm:flex-row bg-card rounded-[2rem] p-4 sm:p-5 border border-border/60 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 gap-5 sm:gap-6 items-center"
                >
                  {/* Square Image Box (Compact) */}
                  <div className="w-full sm:w-36 md:w-44 aspect-video sm:aspect-square relative rounded-2xl overflow-hidden shrink-0 shadow-sm">
                    <Image 
                      src={service.image} 
                      alt={service.title} 
                      fill 
                      className="object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out" 
                    />
                    {/* Subtle color overlay on hover */}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />
                  </div>
                  
                  {/* Content Area */}
                  <div className="flex-grow flex flex-col justify-center w-full">
                    <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors mb-2">
                      {service.title}
                    </h3>
                    
                    <p className="text-xs md:text-sm text-muted-foreground mb-4 line-clamp-2 leading-relaxed">
                      {service.desc}
                    </p>
                    
                    <div className="flex flex-col sm:grid sm:grid-cols-1 gap-2">
                      {service.features.map((feat, i) => (
                         <div key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 size={14} className="text-primary mt-0.5 shrink-0" />
                            <span className="text-[11px] md:text-xs font-semibold text-foreground/80">{feat}</span>
                         </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Hover Arrow Indicator (Mobile hidden for compactness, visible on Desktop hover) */}
                  <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-full border border-border/50 items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all transform translate-x-[-10px] group-hover:translate-x-0 mr-2">
                     <ArrowRight size={18} />
                  </div>
                  
                </motion.div>
              ))}
           </div>

        </div>
      </div>
    </section>
  );
}
