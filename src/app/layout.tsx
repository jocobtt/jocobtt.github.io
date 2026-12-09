import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/component/Navigation";
import Footer from "@/component/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Jacob Braswell · Staff AI Engineer";
const description = "Personal website of Jacob Braswell, Staff AI Engineer at Seekr. Multi-agent systems, RAG, LLM evaluation, interpretability, GPU infrastructure, and air-gapped AI delivery.";
const siteUrl = "https://jocobtt.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Jacob Braswell" }],
  keywords: ["AI Engineer", "Multi-Agent Systems", "RAG", "LLM Evaluation", "Interpretability", "Sovereign AI", "GPU Infrastructure", "Kubernetes", "GitOps", "Air-Gapped AI"],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Jacob Braswell",
    images: [{ url: "/img/me.png", width: 460, height: 460, alt: "Jacob Braswell" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/img/me.png"],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
