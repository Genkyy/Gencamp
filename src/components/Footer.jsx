"use client";

import Link from "next/link";
import { Tent, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const links = {
    Navigasi: [
      { name: "Tentang", href: "#tentang" },
      { name: "Produk", href: "#produk" },
      { name: "Paket", href: "#paket" },
    ],
    Layanan: [
      { name: "Sewa Alat", href: "#produk" },
      { name: "Pemasangan", href: "#layanan" },
      { name: "Guide", href: "#layanan" },
    ],
    Bantuan: [
      { name: "FAQ", href: "#faq" },
      { name: "Testimoni", href: "#testimoni" },
      { name: "Kontak", href: "https://wa.me/6281234567890" },
    ],
  };

  const socials = [
    {
      icon: FaInstagram,
      href: "https://instagram.com/gencamp",
      label: "Instagram",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/6281234567890",
      label: "WhatsApp",
    },
    {
      icon: FaXTwitter,
      href: "#",
      label: "Twitter",
    },
  ];

  return (
    <footer className="pt-20 pb-8 bg-forest text-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Main Grid */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-6 group">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                <Tent size={20} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                Gencamp
              </span>
            </Link>
            <p className="text-white/40 max-w-xs mb-8 leading-relaxed text-sm">
              Partner petualangan camping Anda. Sewa perlengkapan premium yang
              bersih, terawat, dan siap pakai sejak 2019.
            </p>
            <div className="flex gap-3">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-forest transition-all duration-300"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <h4 className="label-caps text-primary mb-6">{title}</h4>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-white/40 hover:text-white transition-colors flex items-center gap-1.5 group text-sm font-medium"
                      >
                        {item.name}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-white/25 text-xs font-medium">
            © 2024 Gencamp. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex gap-6 text-white/25 text-xs font-medium">
            <Link href="#" className="hover:text-white/60 transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="#" className="hover:text-white/60 transition-colors">
              Syarat & Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
