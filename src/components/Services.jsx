"use client";

import { motion } from "framer-motion";
import { Hammer, Users, Camera, Mountain, Truck } from "lucide-react";

const services = [
  { icon: Hammer, title: "Jasa Pemasangan Tenda", desc: "Tinggal terima beres, tenda Anda akan kami pasangkan di lokasi pilihan dengan rapi.", color: "bg-forest" },
  { icon: Users, title: "Pemandu Profesional (Guide)", desc: "Jangan khawatir tersesat, tim ahli kami siap memandu perjalanan Anda ke puncak tertinggi.", color: "bg-primary" },
  { icon: Camera, title: "Dokumentasi Outdoor (Cinematic)", desc: "Abadikan momen epik Anda dengan cinematic video & foto dari tim fotografer kami.", color: "bg-secondary" },
  { icon: Mountain, title: "Trip Organizer", desc: "Kami bantu rencanakan perjalanan camping grup Anda, mulai dari transportasi hingga konsumsi.", color: "bg-accent" },
  { icon: Truck, title: "Antar-Jemput Alat", desc: "Alat kami antar langsung ke depan pintu Anda dan kami ambil kembali setelah selesai.", color: "bg-moss" },
];

export default function Services() {
  return (
    <section id="jasa" className="section-padding bg-forest overflow-hidden relative">
      <div className="absolute top-0 right-0 opacity-10 blur-3xl w-96 h-96 bg-accent rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 opacity-10 blur-3xl w-96 h-96 bg-primary rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-sand font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">🏕️ Jasa Pendukung</span>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-8" data-aos="fade-up" data-aos-delay="100">Layanan Ekstra Untuk Kenyamanan Anda</h2>
            <p className="text-white/70 text-lg md:text-xl font-medium leading-relaxed mb-12" data-aos="fade-up" data-aos-delay="200">
              Gencamp bukan sekadar sewa alat. Kami ingin menjadi partner petualangan seutuhnya bagi Anda. 
              Nikmati fasilitas tambahan kami agar pengalaman outdoor Anda lebih berkesan.
            </p>
            
            <div className="space-y-6" data-aos="fade-right">
              {services.map((service, idx) => (
                <div key={idx} className="flex gap-6 p-6 rounded-3xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 group cursor-default">
                  <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-xl`}>
                    <service.icon className="text-white w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{service.title}</h4>
                    <p className="text-white/60 leading-relaxed text-sm font-medium">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-20 rounded-[4rem] overflow-hidden border-8 border-white/10 shadow-3xl">
              <img 
                src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&q=80&w=1280" 
                alt="Adventure Service" 
                className="w-full h-[800px] object-cover"
              />
            </div>
            
            {/* Badge Overlay */}
            <div className="absolute top-20 -left-20 bg-white p-6 rounded-3xl shadow-3xl z-30 flex items-center gap-4 border-2 border-primary animate-bounce-slow">
              <div className="bg-primary p-3 rounded-full text-white shadow-xl">
                 <Mountain size={28} />
              </div>
              <div className="pr-4">
                 <span className="block text-2xl font-black text-foreground">Sertifikasi</span>
                 <span className="text-muted-foreground text-xs font-bold tracking-widest uppercase">Guide Nasional</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
