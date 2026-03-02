"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Andi Saputra",
    role: "Mahasiswa Pecinta Alam",
    text: "Sewa alat di Gencamp benar-benar memuaskan. Tenda bersih dan wangi, tidak seperti tempat lain yang kadang apek. Proses booking lewat WA juga fast respon banget!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=andi"
  },
  {
    id: 2,
    name: "Rina Kartika",
    role: "Family Camper",
    text: "Paket keluarga di Gencamp sangat lengkap. Tenda 6P-nya luas dan kuat banget waktu hujan lebat semalam. Anak-anak senang, orang tua tenang. Rekoment banget buat liburan keluarga!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=rina"
  },
  {
    id: 3,
    name: "Budi Junaidi",
    role: "Event Organizer Outdoor",
    text: "Tim Gencamp sangat profesional saat membantu pemasangan tenda untuk acara gathering komunitas kami. Alat-alatnya premium dan pengirimannya tepat waktu. Sukses terus Gencamp!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=budi"
  }
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20 px-6">
          <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">💬 Apa Kata Mereka</span>
          <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">Testimoni Nyata Dari <br /> Para Petualang Gencamp</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={testi.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-card p-10 rounded-3xl border border-border/30 shadow-2xl hover:shadow-primary/5 transition-all relative group"
            >
              <div className="absolute top-0 right-10 -translate-y-1/2 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={80} fill="currentColor" className="text-primary" />
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#f59e0b" stroke="none" />
                ))}
              </div>

              <p className="text-foreground/80 leading-relaxed font-medium mb-10 text-lg italic">
                "{testi.text}"
              </p>

              <div className="flex items-center gap-4 border-t pt-8">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg border-2 border-primary/10">
                  <img src={testi.avatar} alt={testi.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-foreground">{testi.name}</h4>
                  <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center" data-aos="zoom-in">
           <div className="inline-flex items-center gap-4 bg-muted px-8 py-5 rounded-3xl border border-border shadow-xl">
             <div className="flex -space-x-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-12 h-12 rounded-full border-4 border-muted overflow-hidden">
                   <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="User" />
                 </div>
               ))}
               <div className="w-12 h-12 rounded-full border-4 border-muted bg-primary text-white flex items-center justify-center text-xs font-black">
                 +500
               </div>
             </div>
             <div>
               <span className="block font-black text-lg text-foreground">Sudah Lebih Dari 1.500+ Pelanggan</span>
               <span className="text-muted-foreground font-bold text-sm">Memberikan ulasan bintang 5 ★★★★★</span>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}
