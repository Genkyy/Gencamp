"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Star, Phone } from "lucide-react";

const packages = [
  {
    id: 1,
    name: "Paket Hemat Pemula",
    price: "75.000",
    description: "Ideal untuk 2 orang yang baru mencoba camping.",
    features: ["Tenda Kapasitas 2P", "2 Sleeping Bag", "1 Matras", "Kompor + Gas", "Nesting Set"],
    popular: false,
    color: "bg-muted"
  },
  {
    id: 2,
    name: "Paket Couple Romantis",
    price: "120.000",
    description: "Lengkap dengan kursi santai untuk berdua.",
    features: ["Tenda Kapasitas 2P", "2 Sleeping Bag", "2 Matras", "Kompor + Gas + Nesting", "2 Kursi Lipat + 1 Meja"],
    popular: true,
    color: "bg-primary text-white"
  },
  {
    id: 3,
    name: "Paket Keluarga Ceria",
    price: "245.000",
    description: "Kapasitas 4-6 orang dengan alat pendukung lengkap.",
    features: ["Tenda Kapasitas 4P/6P", "4-6 Sleeping Bag", "4-6 Matras", "Portable Stove + Grill", "4 Kursi + 1 Meja Besar", "Lampu Tenda"],
    popular: false,
    color: "bg-muted"
  }
];

export default function Packages() {
  return (
    <section id="paket" className="section-padding bg-sand/20 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-black text-xl mb-4 block tracking-[0.3em] uppercase" data-aos="fade-up">
            Exclusive Deals
          </span>
          <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">
            Paket Camping <span className="text-primary italic">Pilihan</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8 rounded-full" />
          <p className="subheading mx-auto" data-aos="fade-up" data-aos-delay="200">
            Hemat hingga 30% dengan paket bundling kami. Dirancang khusus untuk memberikan pengalaman camping terbaik tanpa repot.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className={`group relative flex flex-col rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:-translate-y-4 ${
                pkg.popular ? "ring-4 ring-accent/30 scale-105 z-10" : "bg-white"
              }`}
            >
              {/* Card Header Background Overlay */}
              <div className="absolute top-0 left-0 w-full h-40 bg-forest/10 opacity-50 group-hover:h-full transition-all duration-700 pointer-events-none" />
              
              <div className="p-10 relative z-10 flex flex-col h-full">
                {pkg.popular && (
                  <div className="absolute top-6 right-6 bg-accent text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    Best Choice
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-3xl uppercase tracking-tight mb-2 text-forest group-hover:text-primary transition-colors font-bold">
                    {pkg.name}
                  </h3>
                  <p className="text-muted-foreground text-sm font-medium italic leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="mb-10 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-muted-foreground">Rp</span>
                  <span className="text-6xl font-black text-primary tracking-tighter">
                    {pkg.price}
                  </span>
                  <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    / 24H
                  </span>
                </div>

                <div className="flex-grow">
                  <div className="space-y-5 mb-12">
                    {pkg.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-4 group/item">
                        <div className="p-1.5 rounded-xl bg-sand group-hover/item:bg-primary transition-colors duration-300">
                          <Check size={16} className="text-primary group-hover/item:text-white" strokeWidth={4} />
                        </div>
                        <span className="font-bold text-sm text-foreground/80 group-hover:text-forest transition-colors">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className={`w-full py-6 rounded-[2rem] font-black text-xl tracking-wider transition-all duration-500 uppercase overflow-hidden relative group/btn ${
                  pkg.popular ? "bg-accent text-white hover:bg-forest shadow-2xl" : "bg-forest text-white hover:bg-primary shadow-xl"
                }`}>
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Ambil Paket Ini
                    <ArrowRight size={24} className="group-hover/btn:translate-x-2 transition-transform duration-500" />
                  </span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Solution CTA */}
        <div className="mt-24 p-1 rounded-[4rem] bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20" data-aos="flip-up">
           <div className="bg-white/90 backdrop-blur-xl px-12 py-10 rounded-[3.8rem] flex flex-col lg:flex-row items-center justify-between gap-12 border border-white/50 shadow-inner">
             <div className="flex items-center gap-8">
               <div className="hidden sm:flex w-24 h-24 rounded-[2rem] bg-forest items-center justify-center shrink-0 shadow-2xl transform rotate-3">
                  <Star size={48} className="text-accent" fill="currentColor" />
               </div>
               <div className="text-center lg:text-left">
                 <h4 className="text-3xl font-display uppercase tracking-tight text-forest mb-2">Paket Custom Komunitas</h4>
                 <p className="text-muted-foreground font-medium max-w-xl text-lg">Punya rencana event besar? Mari diskusikan kebutuhan armada alat camping Anda dengan harga yang lebih kompetitif.</p>
               </div>
             </div>
             <button className="bg-forest text-white px-12 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-primary hover:scale-105 transition-all shadow-3xl flex items-center gap-4 group shrink-0">
               Konsultasi Via WA
               <Phone size={28} className="group-hover:rotate-12 transition-transform" />
             </button>
           </div>
        </div>
      </div>
    </section>
  );
}
