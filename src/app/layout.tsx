import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
// import PageBurnLoader from "@/components/PageBurnLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ironflame Solutions | Engineering Built Like Iron, Ignited by Ideas",
    template: "%s | Ironflame Solutions",
  },
  description: "Ironflame Solutions - Web and mobile application development studio. Clean code, direct communication, no bloat. Expert software engineering services.",
  keywords: ["Ironflame", "Ironflame Solutions", "web development", "mobile app development", "software engineering", "clean code"],
  authors: [{ name: "Ironflame Solutions" }],
  creator: "Ironflame Solutions",
  publisher: "Ironflame Solutions",
  metadataBase: new URL("https://ironflame.in"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ironflame.in",
    title: "Ironflame Solutions | Engineering Built Like Iron, Ignited by Ideas",
    description: "Web and mobile application development studio. Clean code, direct communication, no bloat.",
    siteName: "Ironflame Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ironflame Solutions | Engineering Built Like Iron, Ignited by Ideas",
    description: "Web and mobile application development studio. Clean code, direct communication, no bloat.",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon/favicon.ico" },
    ],
    apple: "/favicon/apple-touch-icon.png",
    other: [
      { rel: "manifest", url: "/favicon/site.webmanifest" },
    ],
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <StructuredData />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
