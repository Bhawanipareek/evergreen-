import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import EvergreenRobotBuddy from "@/components/EvergreenRobotBuddy";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evergreen Minerals | Powering Industries With High-Quality Manganese Solutions",
  description:
    "Evergreen Manganese & Minerals Industries Pvt. Ltd. (Empire Group, Est. 1992) — Manufacturer & supplier of Manganese Di-oxide (MnO₂) Powder & Granules, Manganese Oxide (MnO), and Manganese Sulphate (MnSO₄) in Nagpur, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${geist.variable}`}>
      <body className="antialiased bg-[#FDFCFB] text-[#14181B]">
        {children}
        <EvergreenRobotBuddy />
      </body>
    </html>
  );
}
