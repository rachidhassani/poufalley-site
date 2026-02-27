import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Poof Alley — Moroccan Pouf Sourcing for Hotels, Designers & Retailers",
  description:
    "Zero-inventory sourcing partner for premium Moroccan leather poufs. Odor-free, pre-stuffed, hospitality-ready. Sourcing, quality control, and shipping coordination from Morocco to the U.S.",
  metadataBase: new URL("https://poofalley.com"),
  openGraph: {
    title: "Poof Alley — Moroccan Pouf Sourcing",
    description:
      "Odor-free, pre-stuffed Moroccan poufs sourced and quality-controlled for U.S. hotels, interior designers, and retailers.",
    url: "https://poofalley.com",
    siteName: "Poof Alley",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://poofalley.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
