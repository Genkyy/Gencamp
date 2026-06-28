import { Gabarito } from "next/font/google";
import "./globals.css";

const gabarito = Gabarito({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Gencamp | Summer Camp for Kids & Families",
  description:
    "Nestled in breathtaking natural landscapes, Gencamp offers a nurturing and safe space to explore, grow, and belong. Register your child today!",
  keywords:
    "summer camp, kids camp, outdoor activities, nature camp, family camp, gencamp",
  openGraph: {
    title: "Gencamp | Summer Camp for Kids & Families",
    description:
      "Discovering Wonder, Friendship, Adventure, and Life-Long Memories at Gencamp.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${gabarito.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
