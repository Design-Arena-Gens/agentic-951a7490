import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Incredible India | Journey Through Timeless Wonders",
  description:
    "Discover the vibrant culture, breathtaking landscapes, and unforgettable experiences across India with curated journeys, festivals, and travel planning tools.",
  openGraph: {
    title: "Incredible India | Journey Through Timeless Wonders",
    description:
      "Discover the vibrant culture, breathtaking landscapes, and unforgettable experiences across India with curated journeys, festivals, and travel planning tools.",
    url: "https://agentic-951a7490.vercel.app",
    siteName: "Incredible India",
    images: [
      {
        url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        width: 1200,
        height: 630,
        alt: "Amber Fort overlooking Jaipur at sunset",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Incredible India | Journey Through Timeless Wonders",
    description:
      "Plan immersive journeys across India with curated experiences, festivals, and travel inspiration.",
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} bg-stone-50 text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
