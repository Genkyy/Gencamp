"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Tent, Flame, Droplets, Mountain, Compass } from "lucide-react";

const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const options = [
    {
      title: "Glamping Mewah",
      description: "Pengalaman camping bintang 5 di alam terbuka",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      icon: Tent,
    },
    {
      title: "Api Unggun",
      description: "Cerita seru di bawah langit berbintang",
      image:
        "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80",
      icon: Flame,
    },
    {
      title: "Tepi Danau",
      description: "Ketenangan di pinggir danau yang indah",
      image:
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80",
      icon: Droplets,
    },
    {
      title: "Puncak Gunung",
      description: "Pemandangan sunrise yang tak terlupakan",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
      icon: Mountain,
    },
    {
      title: "Ekspedisi Alam",
      description: "Jelajahi hutan dan jalur trekking terbaik",
      image:
        "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80",
      icon: Compass,
    },
  ];

  return (
    <section
      id="galeri"
      className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-card relative overflow-hidden min-h-[100dvh] flex flex-col justify-center"
    >
      {/* Header */}
      <div className="container mx-auto max-w-7xl mb-8">
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-widest mb-4"
          >
            Galeri Gencamp
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-4"
          >
            Destinasi Camping
            <span className="text-muted-foreground"> Pilihan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-base text-muted-foreground max-w-2xl leading-relaxed mx-auto"
          >
            Temukan pengalaman camping premium di lokasi-lokasi paling
            menakjubkan bersama Gencamp.
          </motion.p>
        </div>
      </div>

      {/* Interactive Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto max-w-7xl"
      >
        <div className="flex w-full h-[50vh] md:h-[60vh] max-h-[500px] min-h-[350px] items-stretch overflow-hidden rounded-3xl shadow-xl border border-border/50">
          {options.map((option, index) => {
            const Icon = option.icon;
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                className="relative overflow-hidden transition-all duration-700 ease-in-out cursor-pointer"
                style={{
                  flex: isActive ? "6 1 0%" : "1 1 0%",
                  borderRight:
                    index !== options.length - 1
                      ? "1px solid rgba(255,255,255,0.1)"
                      : "none",
                }}
                onClick={() => setActiveIndex(index)}
              >
                {/* Background Image */}
                <Image
                  src={option.image}
                  alt={option.title}
                  fill
                  className={`object-cover transition-transform duration-700 ${
                    isActive ? "scale-100" : "scale-110"
                  }`}
                />

                {/* Gradient Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-700"
                  style={{
                    background: isActive
                      ? "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)"
                      : "linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 100%)",
                  }}
                />

                {/* Label */}
                <div className="absolute bottom-6 left-5 right-5 flex items-center gap-3 z-10">
                  <div
                    className={`min-w-[44px] h-[44px] flex items-center justify-center rounded-full bg-white/15 backdrop-blur-md border border-white/20 shrink-0 transition-transform duration-500 ${
                      isActive ? "scale-100" : "scale-90"
                    }`}
                  >
                    <Icon size={20} className="text-white" />
                  </div>

                  <div className="overflow-hidden">
                    <div
                      className={`font-bold text-xl text-white transition-all duration-500 ${
                        isActive
                          ? "translate-x-0 opacity-100"
                          : "translate-x-8 opacity-0"
                      }`}
                    >
                      {option.title}
                    </div>
                    <div
                      className={`text-sm text-white/70 font-medium transition-all duration-500 delay-75 ${
                        isActive
                          ? "translate-x-0 opacity-100"
                          : "translate-x-8 opacity-0"
                      }`}
                    >
                      {option.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default Gallery;
