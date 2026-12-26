import type { Metadata } from "next";
import { headingFont, bodyFont } from "@/lib/fonts";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "VELORA | Bridal & Boutique Studio",
    template: "%s | VELORA",
  },
  description:
    "Discover bridal couture, contemporary occasion wear and bespoke fashion at VELORA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
      >
        <SmoothScrollProvider>
          <div className="flex min-h-dvh flex-col">
            <Navbar />

            <div className="flex-1">
              {children}
            </div>

            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}