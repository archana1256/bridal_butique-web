import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  outfits,
  getOutfit,
} from "@/data/collections";

import OutfitDetails from "@/sections/collections/OutfitDetails";

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return outfits.map((outfit) => ({
    category: outfit.category,
    slug: outfit.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category, slug } = await params;

  const outfit = getOutfit(category, slug);

  if (!outfit) {
    return {
      title: "Ensemble Not Found",
    };
  }

  return {
    title: outfit.name,
    description: outfit.description,
  };
}

export default async function OutfitPage({
  params,
}: PageProps) {
  const { category, slug } = await params;

  const outfit = getOutfit(category, slug);

  if (!outfit) {
    notFound();
  }

  return <OutfitDetails outfit={outfit} />;
}