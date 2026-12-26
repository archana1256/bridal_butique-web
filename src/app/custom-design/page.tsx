import type { Metadata } from "next";

import CustomDesignPage from "@/sections/custom-design/CustomDesignPage";

export const metadata: Metadata = {
  title: "Bridal Studio | VELORA",
  description:
    "Discover personalized bridal and contemporary couture through VELORA's bespoke design studio.",
};

export default function Page() {
  return <CustomDesignPage />;
}