"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ShoppingCart, Star, ArrowUpRight } from "lucide-react";

const categories = ["Semua", "Tenda", "Tidur", "Masak", "Pendukung"];

const products = [
  {
    id: 1,
    name: "Tenda Keluarga 6P",
    category: "Tenda",
    price: "Rp 150rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
    badge: "Terlaris",
  },
  {
    id: 2,
    name: "Kompor Portable Set",
    category: "Masak",
    price: "Rp 45rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1510672981848-a1c4f1cb5ccf?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Sleeping Bag Premium",
    category: "Tidur",
    price: "Rp 35rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1445308394109-4ec2920981b1?q=80&w=800&auto=format&fit=crop",
    rating: 5.0,
    badge: "Best Quality",
  },
  {
    id: 4,
    name: "Headlamp LED Pro",
    category: "Pendukung",
    price: "Rp 15rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1513628253939-010e64ac66cd?q=80&w=800&auto=format&fit=crop",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Nesting Set Lengkap",
    category: "Masak",
    price: "Rp 40rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Tenda Dome 2P",
    category: "Tenda",
    price: "Rp 85rb",
    unit: "/ malam",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=800&auto=format&fit=crop",
    rating: 4.8,
  },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState("Semua");

  const allFiltered = activeTab === "Semua"
      ? products
      : products.filter((p) => p.category === activeTab);
      
  // Tampilkan 3 item dalam 1 baris agar proporsional dan tidak raksasa
  const displayedProducts = allFiltered.slice(0, 3);

  return (
    <section id="produk" className="py-12 px-6 md:px-12 lg:px-20 bg-background relative overflow-hidden h-[100dvh] min-h-[700px] flex flex-col justify-center">
      <div className="container mx-auto max-w-7xl relative z-10 h-full flex flex-col justify-center">
        
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Fixed Header & Filters */}
          <div className="w-full lg:w-5/12 shrink-0 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4"
            >
              ⛺ Etalase Sewa
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-4"
            >
              Katalog <br className="hidden lg:block"/>
              <span className="text-muted-foreground">Perlengkapan.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 lg:mb-8 mx-auto lg:mx-0 max-w-sm"
            >
              Pilih perlengkapan premium. Bersih, wangi, dan 100% siap pakai untuk petualangan Anda.
            </motion.p>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-row flex-wrap justify-center lg:justify-start gap-2 w-full mb-6 lg:mb-0"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-2.5 rounded-xl text-xs md:text-sm font-semibold transition-all duration-300 border ${
                    activeTab === cat
                      ? "bg-primary text-white border-primary shadow-md"
                      : "bg-card border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Refined 1-Row Grid */}
          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="group cursor-pointer flex flex-col gap-3"
                  >
                    {/* Borderless Image Container */}
                    <div className="relative aspect-[3/4] w-full rounded-[2rem] overflow-hidden bg-muted shadow-sm">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      
                      {/* Subtle Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {product.badge && (
                        <span className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-white/95 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-widest shadow-sm">
                          {product.badge}
                        </span>
                      )}

                      {/* Quick Add Button */}
                      <div className="absolute bottom-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <button className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Clean Typography Content */}
                    <div className="flex flex-col px-2 mt-2">
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          {product.category}
                        </p>
                        <div className="flex items-center gap-1.5">
                          <Star size={12} className="fill-accent text-accent" />
                          <span className="text-xs font-bold text-foreground">
                            {product.rating}
                          </span>
                        </div>
                      </div>
                      
                      <h4 className="text-base md:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors line-clamp-1 mb-1.5">
                        {product.name}
                      </h4>
                      
                      <p className="text-base font-bold text-primary">
                        {product.price} <span className="text-xs text-muted-foreground font-normal">{product.unit}</span>
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* View All Link (Minimalist) */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-8 text-center lg:text-right px-2"
            >
              <a
                href="https://wa.me/6281234567890?text=Halo%20Gencamp%2C%20saya%20ingin%20lihat%20semua%20perlengkapan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors group"
              >
                <span>Lihat Semua Koleksi ({allFiltered.length})</span>
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
