import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Grill & Chill — Delicious Food, Relaxed Vibes",
    template: "%s | Grill & Chill",
  },
  description:
    "Premium grilled dishes, craft burgers, and refreshing drinks in a relaxed, welcoming atmosphere. Reserve your table today.",
  keywords: ["restaurant", "grill", "burgers", "fine dining", "reservation"],
  openGraph: {
    title: "Grill & Chill",
    description: "Delicious Food, Relaxed Vibes",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
