import { Cormorant_Garamond, Jost } from "next/font/google";

export const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

export const bodyFont = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});