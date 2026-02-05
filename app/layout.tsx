import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Anti-Gravity Goggles | Defy Physics",
  description: "A new class of space-grade optics based on Vibe Coding. Developed by a world-class creative developer using Next.js 14 and Framer Motion.",
  keywords: ["vibe coding", "next.js", "framer motion", "creative developer", "web design", "3d website", "scrollytelling"],
  openGraph: {
    title: "Anti-Gravity Goggles | Defy Physics",
    description: "Experience the next evolution of human optics. A cinematic web experience.",
    url: "https://antigravitytest.vercel.app", // Assuming deployment or generic placeholder
    siteName: "Anti-Gravity Systems",
    images: [
      {
        url: "/sequence/frame_0.jpg",
        width: 1920,
        height: 1080,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anti-Gravity Goggles",
    description: "Vision is no longer bound by physics.",
    images: ["/sequence/frame_0.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} antialiased bg-background text-white`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
