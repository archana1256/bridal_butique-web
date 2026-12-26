import type { Metadata } from "next";
import AboutPage from "@/sections/about/AboutPage";

export const metadata: Metadata = {
  title: "About | VELORA",
  description:
    "Discover VELORA's approach to bridal fashion, contemporary couture and craftsmanship.",
};

export default function Page() {
  return <AboutPage />;
}