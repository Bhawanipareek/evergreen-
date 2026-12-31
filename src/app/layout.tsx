import type { Metadata } from "next";
import EvergreenRobotBuddy from "@/components/EvergreenRobotBuddy";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
        />
      </head>
      <body className="antialiased bg-[#FDFCFB] text-[#14181B]">
        {children}
        <EvergreenRobotBuddy />
      </body>
    </html>
  );
}
