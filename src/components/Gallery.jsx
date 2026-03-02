"use client";

import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=1280",
  "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1280",
  "https://images.unsplash.com/photo-1549413242-b062ca138769?auto=format&fit=crop&q=80&w=1280",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=1280",
  "https://images.unsplash.com/photo-1598214811370-988365ef571d?auto=format&fit=crop&q=80&w=1280",
  "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=1280",
];

export default function Gallery() {
  return (
    <section id="galeri" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">📸 Galeri Gencamp</span>
          <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">Kumpulan Momen <br /> Petualangan Tak Terlupakan</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-[3rem] group cursor-pointer shadow-2xl"
            >
              <img src={img} alt="Adventure Momen" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                 <div className="bg-white/20 backdrop-blur-md px-8 py-3 rounded-full text-white font-black text-lg border border-white/30 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   Lihat Detail
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center" data-aos="fade-up">
           <button className="bg-muted text-foreground px-12 py-5 rounded-3xl font-black text-xl hover:bg-primary hover:text-white transition-all shadow-xl">
             Lihat Selengkapnya di Instagram
           </button>
        </div>
      </div>
    </section>
  );
}
