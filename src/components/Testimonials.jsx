"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Andi Saputra",
    role: "Mahasiswa Pecinta Alam",
    text: "Sewa alat di Gencamp benar-benar memuaskan. Tenda bersih dan wangi, tidak seperti tempat lain yang kadang apek. Proses booking lewat WA juga fast respon banget!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=andi",
  },
  {
    id: 2,
    name: "Rina Kartika",
    role: "Family Camper",
    text: "Paket keluarga di Gencamp sangat lengkap. Tenda 6P-nya luas dan kuat banget waktu hujan lebat semalam. Anak-anak senang, orang tua tenang. Rekomen banget!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=rina",
  },
  {
    id: 3,
    name: "Budi Junaidi",
    role: "Event Organizer Outdoor",
    text: "Tim Gencamp sangat profesional saat membantu pemasangan tenda untuk acara gathering komunitas kami. Alat-alatnya premium dan pengirimannya tepat waktu!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=budi",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="section-padding bg-secondary/30 relative overflow-hidden"
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="label-caps text-primary mb-3 block"
          >
            Testimoni
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="heading-2"
          >
            Apa Kata Mereka
            <span className="text-muted-foreground"> Tentang Gencamp</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={testi.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-card p-7 rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-0 right-6 -translate-y-1/2 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity">
                <Quote size={60} fill="currentColor" className="text-primary" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {[...Array(testi.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" stroke="none" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/80 leading-relaxed mb-8 text-[15px]">
                &ldquo;{testi.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0 border-2 border-primary/10">
                  <Image
                    src={testi.avatar}
                    alt={testi.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm">
                    {testi.name}
                  </h4>
                  <p className="text-muted-foreground text-xs">{testi.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-card px-6 py-4 rounded-2xl border border-border shadow-sm">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-3 border-card overflow-hidden relative"
                >
                  <Image
                    src={`https://i.pravatar.cc/100?u=${i + 10}`}
                    alt="Pelanggan Gencamp"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="w-9 h-9 rounded-full border-3 border-card bg-primary text-white flex items-center justify-center text-[10px] font-bold">
                +500
              </div>
            </div>
            <div className="text-left">
              <span className="block font-semibold text-sm text-foreground">
                1.500+ Pelanggan Puas
              </span>
              <span className="text-muted-foreground text-xs">
                Memberikan ulasan bintang 5
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
