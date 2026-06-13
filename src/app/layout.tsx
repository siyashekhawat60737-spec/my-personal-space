import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClientLayout from "./ClientLayout";
import "./globals.css";

/* ─── Google Fonts ─── */
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/* ─── Metadata ─── */
export const metadata: Metadata = {
  metadataBase: new URL("https://my-personal-space.vercel.app"),
  title: {
    default: "My Personal Space",
    template: "%s | MY PERSONAL SPACE",
  },
  description:
    "A personal blog and creative space exploring ideas, code, and design.",
  keywords: ["blog", "personal", "technology", "design", "development"],
  openGraph: {
    siteName: "My Personal Space",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@mypersonalspace",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* ─── Root Layout ─── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        syne.variable,
        inter.variable,
        jetbrainsMono.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        {/* Noise texture overlay */}
        <div
          className="pointer-events-none fixed inset-0 z-[100] opacity-[0.03] mix-blend-overlay"
          style={{
            backgroundImage: `url("/noise.svg")`,
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
          }}
        />

        <Navbar />

        <ClientLayout>{children}</ClientLayout>

        <Footer />
      </body>
    </html>
  );
}
