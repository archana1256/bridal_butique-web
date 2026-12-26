import type { Metadata } from "next";
import CollectionsPage from "@/sections/collections/CollectionsPage";

export const metadata: Metadata = {
  title: "Collections | VELORA",
  description:
    "Discover VELORA's signature bridal, ethnic and Western couture collections.",
};

export default function Page() {
  return <CollectionsPage />;
}
