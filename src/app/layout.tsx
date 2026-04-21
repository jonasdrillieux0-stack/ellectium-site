import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Ellectium – Loxone Smart Home Installateur | Limburg & Vlaams-Brabant",
  description:
    "Ellectium is uw specialist in slimme woningautomatisatie via Loxone in Limburg en Vlaams-Brabant. Traditionele elektriciteitsinstallaties en domotica voor zelfbouwers en particulieren.",
  keywords: ["Loxone", "domotica", "smart home", "elektriciteit", "zelfbouwers", "Limburg", "Vlaams-Brabant", "woningautomatisatie"],
  metadataBase: new URL("https://ellectium.be"),
  openGraph: {
    title: "Ellectium – Loxone Smart Home Installateur | Limburg & Vlaams-Brabant",
    description: "Slimme woningautomatisatie via Loxone voor zelfbouwers. Traditionele elektriciteit én domotica.",
    url: "https://ellectium.be",
    siteName: "Ellectium",
    locale: "nl_BE",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className="h-full">
      <body className={`${inter.variable} font-sans min-h-full`}>{children}</body>
    </html>
  );
}
