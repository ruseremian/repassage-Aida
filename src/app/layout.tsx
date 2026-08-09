import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Repassage à domicile à Ittenheim | Repassage Aïda";
const description = "Service de repassage à Ittenheim et ses environs. Linge propre repassé avec soin, livraison possible sur rendez-vous. Contact par SMS au 06 20 23 44 48.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Repassage Aïda",
  category: "services",
  keywords: ["repassage Ittenheim", "repassage à domicile", "service de repassage", "linge repassé", "Ittenheim"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "/",
    siteName: "Repassage Aïda",
    title,
    description,
    images: [{ url: "/og.webp", width: 1536, height: 1024, alt: "Repassage Aïda — Repassage à domicile à Ittenheim" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.webp"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f0e6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${manrope.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
