import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AOSInit from "@/components/AOSInit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gencamp | Partner Petualangan Camping Anda",
  description:
    "Penyedia sewa alat camping dan jasa outdoor terpercaya. Camping jadi mudah dan seru bersama Gencamp.",
  keywords:
    "sewa alat camping, jasa outdoor, camping murah, peralatan camping, gencamp",
  openGraph: {
    title: "Gencamp | Sewa Alat Camping & Jasa Outdoor",
    description:
      "Nikmati petualangan seru tanpa ribet beli perlengkapan. Sewa sekarang di Gencamp!",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
