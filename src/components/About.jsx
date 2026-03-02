"use client";

import { motion } from "framer-motion";
import { Users, Tent, Calendar, Verified } from "lucide-react";

const stats = [
  { icon: Users, value: "1500+", label: "Pelanggan Senang" },
  { icon: Tent, value: "50+", label: "Pilihan Tenda" },
  { icon: Calendar, value: "1000+", label: "Total Booking" },
  { icon: Verified, value: "100%", label: "Alat Terawat" },
];

export default function About() {
  return (
    <section id="tentang" className="section-padding bg-sand/30 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 border-8 border-white/50">
              <img
                src="https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1280&auto=format&fit=crop"
                alt="Tent and Team"
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Float Element */}
            <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-xl z-20 translate-y-10 lg:translate-y-0" data-aos="fade-up">
              <span className="text-primary text-4xl block font-black mb-1 leading-none tracking-tighter italic">"Teman Setia <br /> Petualangan"</span>
              <span className="text-secondary font-bold text-sm uppercase tracking-widest">Sejak 2023</span>
            </div>
          </motion.div>

          {/* Text Side */}
          <div className="text-left">
            <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase">🌿 Tentang Gencamp</span>
            <h2 className="heading-2 leading-tight">Membangun Kenangan Indah <br /> di Alam Bebas</h2>
            <p className="subheading mb-8">
              Gencamp lahir dari keinginan membantu setiap orang merasakan kebebasan alam tanpa rasa khawatir. <br /><br />
              Kami bukan sekadar penyedia perlengkapan sewa; kami adalah teman perjalanan Anda yang memastikan setiap detail kenyamanan istirahat Anda di tengah alam terbuka terpenuhi dengan standar kualitas tinggi.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-1 group">
                  <div className="flex items-center gap-3">
                    <stat.icon className="text-primary w-6 h-6 group-hover:scale-125 transition-transform" />
                    <span className="text-3xl font-black text-foreground">{stat.value}</span>
                  </div>
                  <span className="text-muted-foreground font-medium">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6 p-6 rounded-2xl bg-white shadow-lg border border-primary/5">
              <div className="w-16 h-16 rounded-full bg-sand flex items-center justify-center shrink-0">
                <Users className="text-primary w-8 h-8" />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-1">Tim Profesional Outdoor</h4>
                <p className="text-muted-foreground leading-relaxed italic">Kami siap membantu Anda memilih perlengkapan yang tepat untuk rute pendakian atau camping ceria keluarga.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
