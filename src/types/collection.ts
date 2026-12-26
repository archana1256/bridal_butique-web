export type CollectionCategory =
  | "bridal-wear"
  | "wedding-gowns"
  | "mehendi-wear"
  | "reception-wear"
  | "bridesmaid-looks"
  | "boutique-wear";

export interface Category {
  slug: CollectionCategory;
  name: string;
  description: string;
  image: string;
}

export interface OutfitImage {
  src: string;
  alt: string;
  label: string;
}

export interface Outfit {
  id: string;
  slug: string;
  name: string;
  category: CollectionCategory;
  subtitle: string;
  description: string;
  image: string;
  images: OutfitImage[];
  fabric: string;
  color: string;
  craftsmanship: string;
  silhouette: string;
  availability: string;
  featured?: boolean;
}