"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Star } from "lucide-react";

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
    <section id="paket" className="section-padding bg-sand/20 relative">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">💎 Penawaran Spesial</span>
          <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">Paket Camping Terbaik <br /> Sesuai Kebutuhan Anda</h2>
          <p className="subheading mx-auto mt-6" data-aos="fade-up" data-aos-delay="200">
            Dapatkan harga jauh lebih hemat dengan menyewa satu paket lengkap. 
            Semua paket sudah termasuk konsultasi gratis mengenai lokasi camping.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`relative p-10 rounded-[3rem] shadow-2xl transition-all duration-500 border border-border/10 flex flex-col ${pkg.color} ${pkg.popular ? "scale-105 z-20 group" : "hover:-translate-y-2 hover:bg-white hover:border-primary/20"}`}
            >
              {pkg.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-8 py-2.5 rounded-full text-sm font-black tracking-widest uppercase shadow-xl flex items-center gap-2 border-4 border-white">
                  <Star size={18} fill="currentColor" />
                  Paling Populer
                </div>
              )}

              <div className="mb-10 text-center">
                <h3 className={`text-2xl font-black mb-4 ${pkg.popular ? "text-white" : "text-foreground"}`}>{pkg.name}</h3>
                <p className={`text-sm mb-8 italic ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>{pkg.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className={`text-lg font-bold mb-2 ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>Rp</span>
                  <span className={`text-6xl font-black ${pkg.popular ? "text-white" : "text-primary"}`}>{pkg.price}</span>
                  <span className={`text-sm font-bold mb-2 uppercase ${pkg.popular ? "text-white/80" : "text-muted-foreground"}`}>/ Hari</span>
                </div>
              </div>

              <div className="flex-grow">
                <div className="space-y-4 mb-10">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className={`p-1 rounded-full shrink-0 ${pkg.popular ? "bg-white/20" : "bg-primary/10"}`}>
                        <Check size={18} className={pkg.popular ? "text-white" : "text-primary"} strokeWidth={3} />
                      </div>
                      <span className={`font-bold text-sm ${pkg.popular ? "text-white/90" : "text-foreground/80"}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-2 group-hover:scale-105 transform active:scale-95 ${pkg.popular ? "bg-accent text-white hover:bg-white hover:text-primary shadow-xl" : "bg-primary text-white hover:bg-forest shadow-lg hover:shadow-primary/30"}`}>
                Booking Sekarang
                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-10 p-10 bg-white shadow-2xl rounded-3xl border border-primary/5" data-aos="zoom-in">
           <div className="text-center md:text-left">
             <h4 className="text-2xl font-black mb-2 text-foreground">Butuh paket custom untuk komunitas?</h4>
             <p className="text-muted-foreground font-medium italic">Hubungi kami untuk mendapatkan penawaran khusus sesuai jumlah anggota komunitas Anda.</p>
           </div>
           <button className="bg-secondary text-white px-10 py-5 rounded-2xl font-extrabold text-xl hover:bg-earth transition-all shadow-xl hover:shadow-secondary/30 shrink-0">
             Konsultasi Sekarang
           </button>
        </div>
      </div>
    </section>
  );
}
