"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1464983953574-0892a716854b?q=80&w=2000&auto=format&fit=crop"
          alt="Pemandangan camping malam hari dengan api unggun"
          fill
          className="object-cover brightness-[0.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/60 to-forest/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="label-caps text-white/50 mb-4 block">
            Siap Berpetualang?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
            Mulai Petualangan
            <span className="text-white/50"> Seru Anda Sekarang</span>
          </h2>
          <p className="text-white/60 text-base md:text-lg mb-10 leading-relaxed">
            Tidak perlu beli perlengkapan mahal — cukup sewa di Gencamp, dan
            Anda siap menikmati alam. Hubungi kami sekarang untuk booking!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/6281234567890?text=Halo%20Gencamp%2C%20saya%20ingin%20booking%20alat%20camping"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-forest rounded-full font-semibold text-base hover:scale-[1.03] transition-transform flex items-center gap-3 shadow-lg group"
            >
              <MessageCircle size={18} />
              Chat WhatsApp
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
            <a
              href="https://instagram.com/gencamp"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-white rounded-full font-semibold text-base border border-white/20 hover:bg-white/10 transition-all flex items-center gap-3"
            >
              <FaInstagram size={18} />
              Follow Instagram
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
