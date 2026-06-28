"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";

// Teks jawaban telah dioptimalkan agar lebih singkat (scannable) untuk audiens
const faqs = [
  {
    question: "Bisa sewa mendadak?",
    answer:
      "Bisa. Langsung datang ke basecamp atau chat WA kami. Namun untuk akhir pekan, kami sarankan booking H-2 agar stok aman.",
  },
  {
    question: "Apa syarat jaminannya?",
    answer:
      "Cukup titipkan satu identitas asli yang masih berlaku (KTP/SIM/Paspor). Identitas Anda akan kami simpan aman di brankas.",
  },
  {
    question: "Apakah tenda bersih & wangi?",
    answer:
      "Pasti. Semua perlengkapan kami cuci dan sterilisasi setelah dipakai. Kami jamin 100% siap pakai tanpa bau apek.",
  },
  {
    question: "Tersedia layanan antar-jemput?",
    answer:
      "Tersedia. Kami bisa mengantar alat langsung ke rumah atau titik kumpul Anda (ada penyesuaian ongkos kirim sesuai jarak).",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 px-6 md:px-12 lg:px-20 bg-background relative overflow-hidden flex flex-col justify-center">
      
      {/* Container max-w-7xl to match Products.jsx spacing */}
      <div className="container mx-auto max-w-7xl relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
           
           {/* LEFT COLUMN: Sticky Header (Mirrors Products.jsx & Services.jsx) */}
           <div className="w-full lg:w-5/12 shrink-0 lg:sticky lg:top-32 text-center lg:text-left">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4"
              >
                ❓ Pusat Bantuan
              </motion.span>
              
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-4"
              >
                Pertanyaan <br className="hidden lg:block"/>
                <span className="text-muted-foreground">Umum.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6 lg:mb-8 mx-auto lg:mx-0 max-w-sm"
              >
                Temukan jawaban cepat untuk keraguan Anda. Klik pada pertanyaan di samping untuk melihat detailnya.
              </motion.p>
              
              <motion.a 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-foreground text-background rounded-full font-bold text-sm hover:bg-primary transition-colors shadow-lg shadow-foreground/20 group mx-auto lg:mx-0"
              >
                Tanya via WhatsApp 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
           </div>

           {/* RIGHT COLUMN: Premium Accordion (Hides text for lazy readers) */}
           <div className="w-full lg:w-7/12 flex flex-col pt-4">
              {faqs.map((faq, idx) => {
                const isActive = activeIndex === idx;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="border-b border-border/60 group"
                  >
                    {/* Clickable Header */}
                    <button
                      onClick={() => toggleFAQ(idx)}
                      className="w-full py-6 md:py-8 flex justify-between items-center text-left gap-6 focus:outline-none"
                    >
                      <h3 
                        className={`text-lg md:text-xl lg:text-2xl font-bold tracking-tight transition-colors duration-300 ${
                          isActive ? "text-primary" : "text-foreground group-hover:text-primary/70"
                        }`}
                      >
                        {faq.question}
                      </h3>
                      
                      {/* Elegant Icon */}
                      <div className="shrink-0 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-border/50 group-hover:border-primary/50 transition-colors bg-secondary/30">
                        <Plus 
                          strokeWidth={2}
                          className={`w-5 h-5 transition-transform duration-500 ${
                            isActive ? "rotate-45 text-primary" : "rotate-0 text-muted-foreground group-hover:text-primary"
                          }`}
                        />
                      </div>
                    </button>

                    {/* Expandable Answer */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pr-12 md:pr-16">
                            <p className="text-sm md:text-base font-medium text-muted-foreground leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
           </div>

        </div>
      </div>
    </section>
  );
}
