"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import Image from "next/image";

const packages = [
  {
    name: "Paket Pemula",
    desc: "Cocok untuk yang baru pertama kali camping",
    price: "75.000",
    features: [
      "Tenda Dome 2 Orang",
      "2 Sleeping Bag",
      "Kompor Portable + Gas",
      "Matras Foam",
    ],
    status: "Hemat",
    popular: false,
    image: "/images/paket_pemula_v2.png"
  },
  {
    name: "Paket Couple",
    desc: "Romantis camping berdua dengan fasilitas lengkap",
    price: "120.000",
    features: [
      "Tenda 4P Premium",
      "2 Sleeping Bag Tebal",
      "Full Kitchen Set",
      "2 Kursi Lipat",
      "Lampu Tenda LED",
    ],
    status: "Populer",
    popular: true,
    image: "/images/paket_couple_v2.png"
  },
  {
    name: "Paket Keluarga",
    desc: "Camping seru bersama keluarga tercinta",
    price: "245.000",
    features: [
      "Tenda Tunnel 6 Orang",
      "4 Sleeping Bag",
      "Full BBQ Grill Set",
      "Meja + 4 Kursi Lipat",
      "Cooler Box",
      "Lampu Tenda LED",
    ],
    status: "Terlengkap",
    popular: false,
    image: "/images/paket_keluarga_v2.png"
  },
];

export default function Packages() {
  return (
    <section id="paket" className="py-20 lg:py-32 px-6 md:px-12 lg:px-20 bg-background relative overflow-hidden">
      <div className="container mx-auto max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            ⛺ Bundling Eksklusif
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-6"
          >
            Pilih Paket <span className="text-muted-foreground">Petualanganmu.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl"
          >
            Sewa satuan bisa, borongan lebih menguntungkan. Semua paket di bawah ini sudah kami kurasi agar Anda tinggal berangkat.
          </motion.p>
        </div>

        {/* Illustration Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className={`group flex flex-col w-full rounded-[2rem] overflow-hidden bg-card border shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${pkg.popular ? 'border-primary/50 ring-2 ring-primary ring-offset-4 ring-offset-background' : 'border-border/50'}`}
            >
               {/* Illustration Top Area */}
               <div className="relative w-full h-[220px] lg:h-[240px] bg-secondary/30 overflow-hidden shrink-0">
                  <Image 
                    src={pkg.image} 
                    alt={pkg.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/90 backdrop-blur-md text-[9px] font-bold text-primary uppercase tracking-widest shadow-sm">
                      {pkg.status}
                    </div>
                    
                    {pkg.popular && (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-white bg-primary px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg animate-pulse">
                        <Star size={10} className="fill-white" /> Favorit
                      </span>
                    )}
                  </div>
               </div>
               
               {/* Content Bottom Area */}
               <div className="p-5 lg:p-6 flex flex-col flex-grow bg-card z-20">
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight text-foreground mb-1.5 group-hover:text-primary transition-colors">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-5 line-clamp-2">
                    {pkg.desc}
                  </p>
                  
                  <div className="flex flex-col gap-2.5 mb-6 flex-grow">
                    {pkg.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                         <div className="mt-0.5 w-3.5 h-3.5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Check size={8} className="text-primary" />
                         </div>
                         <span className="text-[11px] md:text-xs font-medium text-foreground">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-end justify-between pt-4 border-t border-border/60">
                    <div>
                       <p className="text-[9px] uppercase text-muted-foreground tracking-widest mb-0.5">Mulai dari</p>
                       <p className="text-xl md:text-2xl font-bold text-foreground">
                         <span className="text-base font-medium mr-1">Rp</span>
                         {pkg.price} 
                         <span className="text-[9px] font-normal text-muted-foreground ml-1">/ malam</span>
                       </p>
                    </div>
                    
                    <a
                      href={`https://wa.me/6281234567890?text=Halo%20Gencamp%2C%20saya%20tertarik%20dengan%20${encodeURIComponent(pkg.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-110 shadow-lg transition-transform"
                    >
                       <ArrowRight size={16} />
                    </a>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
