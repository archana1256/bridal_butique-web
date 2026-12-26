import type { Metadata } from "next";
import LookbookPage from "@/sections/lookbook/LookbookPage";

export const metadata: Metadata = {
  title: "Lookbook | VELORA",
  description:
    "Explore VELORA's bridal and contemporary fashion editorials.",
};

export default function Page() {
  return <LookbookPage />;
}