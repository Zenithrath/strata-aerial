import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "STRATA Aerial — Pemetaan LiDAR, Topografi Drone & Inspeksi Industri",
  description:
    "Layanan akuisisi data geospasial presisi tinggi berbasis drone LiDAR multi-return, VTOL fotogrametri RTK, audit volumetrik tambang, dan inspeksi thermal untuk proyek infrastruktur & energi di Indonesia.",
  keywords: [
    "jasa drone lidar",
    "pemetaan topografi drone",
    "survey volumetrik stockpile",
    "ortofoto perkebunan sawit",
    "inspeksi thermal plts",
    "strata aerial indonesia",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-[#F4F4F0] font-sans text-[#111315] antialiased selection:bg-[#D93829] selection:text-white">
        {children}
      </body>
    </html>
  );
}
