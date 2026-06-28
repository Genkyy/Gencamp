"use client";

import { motion } from "framer-motion";

const brands = [
  "EIGER",
  "NATUREHIKE",
  "CONSINA",
  "COLUMBIA",
  "QUECHUA",
  "FORCLAZ",
  "AVTECH",
];

export default function LogoMarquee() {
  return (
    <div className="py-10 bg-card border-y border-border overflow-hidden">
      <div className="container mx-auto px-6 mb-6">
        <p className="label-caps text-center opacity-60">
          Brand Perlengkapan yang Kami Sewakan
        </p>
      </div>

      <div className="flex overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-16 items-center min-w-full"
        >
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={i}
              className="text-2xl md:text-4xl font-bold text-foreground/10 tracking-tight transition-colors hover:text-primary/40 cursor-default select-none"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
