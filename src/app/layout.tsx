import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "GLACIERA | Beyond Hydration",
  description: "Experience the purity of GLACIERA, premium natural mineral water crafted from untouched sources with exceptional purity. Cinematic hydration for the refined palate.",
  keywords: ["premium water", "mineral water", "Glaciera", "luxury hydration", "natural spring water", "pure water"],
  authors: [{ name: "Glaciera" }],
  creator: "Glaciera",
  publisher: "Glaciera",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "GLACIERA | Beyond Hydration",
    description: "Premium natural mineral water crafted from untouched sources with exceptional purity.",
    url: "https://glaciera.vercel.app",
    siteName: "GLACIERA",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GLACIERA | Beyond Hydration",
    description: "Premium natural mineral water crafted from untouched sources with exceptional purity.",
    creator: "@glaciera",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} font-sans antialiased`}>
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}
