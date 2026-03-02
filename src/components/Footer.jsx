"use client";

import Link from "next/link";
import { Tent } from "lucide-react";
import { 
  FaTwitter, 
  FaFacebookF, 
  FaInstagram, 
  FaPinterestP, 
  FaDribbble 
} from "react-icons/fa";

export default function Footer() {
  const navLinks = [
    { name: "ABOUT US", href: "#tentang" },
    { name: "ACTIVITIES", href: "#layanan" },
    { name: "OUR SERVICES", href: "#jasa" },
    { name: "OUR TEAM", href: "#kontak" },
    { name: "BLOG", href: "#" },
  ];

  const socialLinks = [
    { icon: FaTwitter, href: "#" },
    { icon: FaFacebookF, href: "#" },
    { icon: FaInstagram, href: "#" },
    { icon: FaPinterestP, href: "#" },
    { icon: FaDribbble, href: "#" },
  ];

  return (
    <footer className="bg-[#2d4a22] text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Logo & Brand Section */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-2">
            <Tent className="w-16 h-16 text-white" strokeWidth={1.5} />
            <h2 className="text-6xl font-light tracking-[0.2em] uppercase">
              GENCAMP
            </h2>
          </div>
          <p className="text-sm tracking-[0.5em] font-medium opacity-80 uppercase pl-20">
            CAMPING & ADVENTURE
          </p>
        </div>

        {/* Navigation Section */}
        <nav className="w-full mb-20">
          <ul className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="text-xs font-bold tracking-[0.2em] hover:text-white/70 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social Icons with Lines Section */}
        <div className="w-full flex items-center gap-8 px-4">
          <div className="flex-1 h-[1px] bg-white/20"></div>
          
          <div className="flex items-center gap-4">
            {socialLinks.map((social, idx) => (
              <Link
                key={idx}
                href={social.href}
                className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center hover:bg-white hover:text-[#2d4a22] transition-all duration-300"
              >
                <social.icon size={16} />
              </Link>
            ))}
          </div>

          <div className="flex-1 h-[1px] bg-white/20"></div>
        </div>

        {/* Copyright Section (Optional, added for completeness) */}
        <div className="mt-16 text-[10px] tracking-[0.3em] font-medium opacity-40 uppercase">
          © 2026 GENCAMP. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
