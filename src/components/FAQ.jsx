"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Apakah bisa sewa mendadak?",
    answer: "Tentu bisa! Selama stok alat masih tersedia, Anda bisa langsung datang ke basecamp kami atau hubungi kami lewat WhatsApp. Namun kami sangat menyarankan booking H-2 untuk menjamin ketersediaan alat."
  },
  {
    question: "Apakah harus memberikan jaminan/deposit?",
    answer: "Ya, kami memerlukan jaminan berupa identitas asli (KTP/SIM/Kartu Pelajar) atau deposit sejumlah uang tertentu yang akan dikembalikan saat alat dikembalikan dalam kondisi baik."
  },
  {
    question: "Bagaimana sistem pengambilan barang?",
    answer: "Barang bisa diambil langsung di basecamp Gencamp mulai jam 08:00 WIB. Saat pengambilan, tim kami akan melakukan pengecekan alat bersama Anda untuk memastikan semua dalam kondisi lengkap dan berfungsi."
  },
  {
    question: "Apakah tersedia jasa pengantaran?",
    answer: "Tentu! Kami menyediakan jasa antar-jemput alat sampai ke rumah Anda atau langsung ke lokasi camping dengan biaya tambahan yang terjangkau tergantung jarak tempuh."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="faq" className="section-padding bg-sand/10 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
          <div className="lg:w-1/2">
            <span className="text-primary font-bold text-lg mb-4 block tracking-widest uppercase" data-aos="fade-up">❓ Punya Pertanyaan?</span>
            <h2 className="heading-2" data-aos="fade-up" data-aos-delay="100">Pertanyaan Yang Sering Diajukan</h2>
            <p className="subheading mb-12" data-aos="fade-up" data-aos-delay="200">
               Masih ragu atau ada yang kurang jelas? Mungkin jawaban yang Anda cari ada di sini. 
               Jika belum terjawab, langsung hubungi tim kami lewat WhatsApp ya!
            </p>
            
            <div className="flex items-center gap-6 p-8 bg-white shadow-2xl rounded-3xl border border-primary/5 transition-transform hover:scale-105" data-aos="zoom-in">
              <div className="bg-primary/10 p-5 rounded-2xl flex items-center justify-center shrink-0">
                <HelpCircle size={40} className="text-primary" />
              </div>
              <div>
                <h4 className="font-black text-xl mb-1 text-foreground">Butuh bantuan lebih lanjut?</h4>
                <p className="text-muted-foreground font-medium mb-4 italic leading-relaxed text-sm">Tim kami standby 24/7 untuk menjawab pertanyaan seputar persiapan camping Anda.</p>
                <button className="text-primary font-black text-lg underline hover:text-forest transition-colors flex items-center gap-2">
                   Hubungi WhatsApp Kami
                </button>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-4" data-aos="fade-left">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${activeIndex === idx ? "bg-white border-primary/20 shadow-2xl" : "bg-white/50 border-border hover:bg-white"}`}
              >
                <button
                  onClick={() => setActiveIndex(activeIndex === idx ? -1 : idx)}
                  className="w-full text-left p-8 flex justify-between items-center gap-6"
                >
                  <span className={`text-xl font-bold transition-colors ${activeIndex === idx ? "text-primary" : "text-foreground"}`}>
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full transition-colors ${activeIndex === idx ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                    {activeIndex === idx ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>

                <AnimatePresence>
                  {activeIndex === idx && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-8 pb-8"
                    >
                      <div className="h-px bg-border mb-8" />
                      <p className="text-muted-foreground leading-relaxed font-medium text-lg">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
