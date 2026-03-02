"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Star, Eye } from "lucide-react";

const products = [
  { id: 1, name: "Tenda Doom 2-3 P", category: "Tidur", price: "35.000", image: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1280", best: true },
  { id: 2, name: "Tenda Kapasitas 4 P", category: "Tidur", price: "45.000", image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1280", best: false },
  { id: 3, name: "Sleeping Bag Polar", category: "Tidur", price: "10.000", image: "https://images.unsplash.com/photo-1549413242-b062ca138769?auto=format&fit=crop&q=80&w=1280", best: false },
  { id: 4, name: "Kompor Portable", category: "Masak", price: "10.000", image: "https://images.unsplash.com/photo-1598214811370-988365ef571d?auto=format&fit=crop&q=80&w=1280", best: true },
  { id: 5, name: "Nesting 3 in 1", category: "Masak", price: "10.000", image: "https://images.unsplash.com/photo-1628185567303-31f496468ea3?auto=format&fit=crop&q=80&w=1280", best: false },
  { id: 6, name: "Kursi Lipat", category: "Pendukung", price: "7.000", image: "https://images.unsplash.com/photo-1596434449261-268e3760a996?auto=format&fit=crop&q=80&w=1280", best: false },
  { id: 7, name: "Meja Camping", category: "Pendukung", price: "15.000", image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=1280", best: false },
  { id: 8, name: "Matras Angin", category: "Tidur", price: "12.000", image: "https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?auto=format&fit=crop&q=80&w=1280", best: false },
];

const categories = ["Semua", "Tidur", "Masak", "Pendukung"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredProducts = products.filter(
    (product) => activeCategory === "Semua" || product.category === activeCategory
  );

  return (
    <section id="alat" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">🛒 Katalog Alat</span>
            <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">Pilih Perlengkapan <br /> Terbaik Untuk Petualangan Kamu</h2>
          </div>
          
          <div className="flex flex-wrap gap-2 md:gap-4 scroll-smooth overflow-x-auto pb-2 scrollbar-none" data-aos="fade-left">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg shadow-primary/30 transform -translate-y-1"
                    : "bg-muted text-foreground/70 hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-card rounded-3xl overflow-hidden border border-border/40 shadow-sm hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button className="bg-white/90 p-3 rounded-full hover:bg-white transition-transform transform active:scale-90 shadow-xl">
                      <Eye className="text-primary" size={24} />
                    </button>
                    <button className="bg-primary p-3 rounded-full hover:bg-forest transition-transform transform active:scale-90 shadow-xl">
                      <ShoppingCart className="text-white" size={24} />
                    </button>
                  </div>
                  
                  {product.best && (
                    <div className="absolute top-4 left-4 bg-accent text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-lg z-20 flex items-center gap-1.5">
                      <Star size={12} fill="currentColor" />
                      Best Seller
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-foreground z-20">
                    {product.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex flex-col">
                      <span className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-0.5">Sewa Per Hari</span>
                      <span className="text-2xl font-black text-foreground">Rp {product.price}</span>
                    </div>
                    <button className="bg-muted px-4 py-2.5 rounded-xl font-bold text-sm text-foreground hover:bg-primary hover:text-white transition-all flex items-center gap-2 group-hover:bg-primary/10 group-hover:text-primary">
                      Pesan
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 text-center" data-aos="fade-up">
           <p className="text-muted-foreground mb-6 font-medium italic">Menemukan apa yang Anda cari? Semua alat sudah melalui tahap pencucian dan steril.</p>
           <button className="bg-accent text-white px-10 py-5 rounded-3xl font-black text-xl hover:bg-secondary transition-all shadow-xl hover:shadow-accent/40 flex items-center gap-3 mx-auto">
             Lihat Semua Katalog (50+ Alat)
             <Eye size={24} />
           </button>
        </div>
      </div>
    </section>
  );
}
