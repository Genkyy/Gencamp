"use client";

import Link from "next/link";
import { 
  Tent, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Youtube, 
  ArrowRight, 
  Clock,
  Heart
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="kontak" className="bg-forest pt-32 pb-12 relative overflow-hidden">
      {/* CTA Section Integrated in Footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6 max-w-5xl z-30">
        <div className="bg-accent p-12 rounded-[4rem] shadow-3xl flex flex-col md:flex-row items-center justify-between gap-10 border-8 border-forest/10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary opacity-20 transform -skew-x-12 translate-x-1/2" />
          
          <div className="relative z-10 text-center md:text-left">
            <h3 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">Siap Berpetualang <br /> Sekarang Juga?</h3>
            <p className="text-white/80 font-bold text-lg max-w-md">Klik tombol di samping untuk konsultasi cepat via WhatsApp!</p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-6 w-full md:w-auto">
            <button className="bg-white text-primary px-10 py-5 rounded-3xl font-black text-2xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-4">
              <Phone size={28} />
              Hubungi WhatsApp
            </button>
            <button className="bg-black/10 backdrop-blur-xl border-4 border-white/20 text-white px-8 py-5 rounded-3xl font-black text-2xl hover:bg-white/10 transition-all flex items-center justify-center">
              <Instagram size={28} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <div className="bg-primary p-3 rounded-2xl group-hover:scale-110 transition-transform shadow-xl">
                <Tent className="text-white w-8 h-8" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white">
                GENCAMP
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed font-medium mb-10 text-lg">
              Partner terpercaya petualangan camping Anda. Kami sediakan alat berkualitas agar istirahat Anda di alam mewah dan nyaman.
            </p>
            <div className="flex gap-4">
              <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all shadow-xl"><Instagram size={28} /></button>
              <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all shadow-xl"><Facebook size={28} /></button>
              <button className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all shadow-xl"><Youtube size={28} /></button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-2xl font-black text-white mb-8 border-l-4 border-primary pl-4">Navigasi Cepat</h4>
            <ul className="space-y-6">
              {["Beranda", "Tentang Kami", "Katalog Alat", "Paket Sewa", "Jasa Pendukung", "Testimoni Pelanggan"].map(link => (
                <li key={link}>
                  <Link href="#" className="text-white/70 hover:text-primary font-bold text-lg flex items-center gap-3 group transition-colors">
                    <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-2xl font-black text-white mb-8 border-l-4 border-primary pl-4">Kontak Kami</h4>
            <ul className="space-y-8">
              <li className="flex gap-6">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-primary shrink-0"><MapPin size={24} /></div>
                <div>
                  <span className="block text-white/40 text-xs font-black uppercase tracking-widest mb-1">Basecamp</span>
                  <p className="text-white/80 font-bold leading-relaxed">Jl. Raya Petualang No. 45 <br /> Kec. Perkemahan, Jawa Barat</p>
                </div>
              </li>
              <li className="flex gap-6">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-primary shrink-0"><Phone size={24} /></div>
                <div>
                  <span className="block text-white/40 text-xs font-black uppercase tracking-widest mb-1">WhatsApp</span>
                  <p className="text-white/80 font-bold leading-relaxed">+62 812-3456-7890</p>
                </div>
              </li>
              <li className="flex gap-6">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10 text-primary shrink-0"><Mail size={24} /></div>
                <div>
                  <span className="block text-white/40 text-xs font-black uppercase tracking-widest mb-1">Email Resmi</span>
                  <p className="text-white/80 font-bold leading-relaxed">halo@gencamp.com</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Operational Hours */}
          <div>
            <h4 className="text-2xl font-black text-white mb-8 border-l-4 border-primary pl-4">Jam Layanan</h4>
            <div className="bg-white/5 p-8 rounded-[3rem] border border-white/10 relative overflow-hidden group">
               <div className="absolute -right-10 top-1/2 -translate-y-1/2 opacity-5 text-white transform rotate-12 transition-transform group-hover:rotate-0 duration-500">
                  <Clock size={160} />
               </div>
               
               <ul className="space-y-6 relative z-10">
                 <li className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="text-white/70 font-bold">Senin - Jumat</span>
                    <span className="bg-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-black border border-primary/20">08:00 - 20:00</span>
                 </li>
                 <li className="flex justify-between items-center pb-4 border-b border-white/10">
                    <span className="text-white/70 font-bold">Sabtu - Minggu</span>
                    <span className="bg-accent/20 text-accent px-4 py-1.5 rounded-full text-xs font-black border border-accent/20">07:00 - 22:00</span>
                 </li>
                 <li>
                    <p className="text-white/40 text-xs font-medium italic mt-4 leading-relaxed">*Layanan pesan antar tetap melayani booking 24 jam via website & WhatsApp.</p>
                 </li>
               </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 font-bold text-sm tracking-wide">
            © 2026 GENCAMP INDONESIA. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2 group cursor-pointer">
            <span className="text-white/40 font-bold text-sm tracking-wide transition-colors group-hover:text-white">MADE WITH</span>
            <Heart size={16} fill="#ef4444" className="text-red-500" />
            <span className="text-white/40 font-bold text-sm tracking-wide transition-colors group-hover:text-white uppercase">BY ANTIGRAVITY FOR OUTDOOR LOVERS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
