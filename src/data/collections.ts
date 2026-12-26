import type {
    Category,
    CollectionCategory,
    Outfit,
  } from "@/types/collection";
  
  const BASE = "/images/collections";
  
  export const categories: Category[] = [
    {
      slug: "bridal-wear",
      name: "Bridal Wear",
      description:
        "Heritage craftsmanship meets extraordinary bridal silhouettes.",
      image: `${BASE}/bridal-wear/royal-bride.webp`,
    },
    {
      slug: "wedding-gowns",
      name: "Wedding Gowns",
      description:
        "Contemporary romance expressed through timeless Western silhouettes.",
      image: `${BASE}/wedding-gowns/ivory-elegance.webp`,
    },
    {
      slug: "mehendi-wear",
      name: "Mehendi Wear",
      description:
        "Expressive colours and intricate details for joyful celebrations.",
      image: `${BASE}/mehendi-wear/olive-garden.webp`,
    },
    {
      slug: "reception-wear",
      name: "Reception Wear",
      description:
        "Statement ensembles designed for unforgettable evenings.",
      image: `${BASE}/reception-wear/midnight-affair.webp`,
    },
    {
      slug: "bridesmaid-looks",
      name: "Bridesmaid Looks",
      description:
        "Graceful silhouettes for the women who celebrate beside you.",
      image: `${BASE}/bridesmaid-looks/rose-satin.webp`,
    },
    {
      slug: "boutique-wear",
      name: "Boutique Wear",
      description:
        "Distinctive ethnic and Western fashion for every special occasion.",
      image: `${BASE}/boutique-wear/silken-grace.webp`,
    },
  ];
  
  type OutfitInput = Omit<
    Outfit,
    "id" | "image" | "images" | "availability"
  >;
  
  function createOutfit(input: OutfitInput): Outfit {
    const image =
      `${BASE}/${input.category}/${input.slug}.webp`;
  
    return {
      ...input,
      id: `${input.category}-${input.slug}`,
      image,
      availability: "Made to Measure",
      images: [
        {
          src: image,
          alt: `${input.name} by VELORA`,
          label: "Front",
        },
      ],
    };
  }
  
  export const outfits: Outfit[] = [
    // BRIDAL WEAR
  
    createOutfit({
      slug: "royal-bride",
      name: "Royal Bride",
      category: "bridal-wear",
      subtitle: "Heritage Bridal Couture",
      description:
        "A majestic burgundy bridal ensemble enriched with intricate antique gold embroidery, inspired by the enduring beauty of Indian craftsmanship.",
      fabric: "Silk Velvet",
      color: "Royal Burgundy",
      craftsmanship: "Hand Embroidery and Zari",
      silhouette: "Traditional Lehenga",
      featured: true,
    }),
  
    createOutfit({
      slug: "gilded-heritage",
      name: "Gilded Heritage",
      category: "bridal-wear",
      subtitle: "Signature Bridal Couture",
      description:
        "Champagne tones and intricate embellishments come together in a graceful bridal silhouette.",
      fabric: "Silk and Organza",
      color: "Champagne Gold",
      craftsmanship: "Zari and Beadwork",
      silhouette: "Flared Lehenga",
    }),
  
    createOutfit({
      slug: "emerald-reverie",
      name: "Emerald Reverie",
      category: "bridal-wear",
      subtitle: "Heritage Collection",
      description:
        "Rich emerald tones complemented by elaborate embroidery and beautifully balanced proportions.",
      fabric: "Raw Silk",
      color: "Deep Emerald",
      craftsmanship: "Hand Embroidery",
      silhouette: "Traditional Lehenga",
    }),
  
    // WEDDING GOWNS
  
    createOutfit({
      slug: "ivory-elegance",
      name: "Ivory Elegance",
      category: "wedding-gowns",
      subtitle: "Contemporary Bridal",
      description:
        "A refined ivory gown defined by fluid satin, clean tailoring and graceful movement.",
      fabric: "Bridal Satin",
      color: "Ivory",
      craftsmanship: "Precision Tailoring",
      silhouette: "A-Line Gown",
      featured: true,
    }),
  
    createOutfit({
      slug: "eternal-romance",
      name: "Eternal Romance",
      category: "wedding-gowns",
      subtitle: "Romantic Bridal Couture",
      description:
        "Delicate lace and soft textures create an enduring expression of bridal romance.",
      fabric: "Lace and Tulle",
      color: "Soft White",
      craftsmanship: "Lace Appliqué",
      silhouette: "Long-Sleeve Gown",
    }),
  
    createOutfit({
      slug: "modern-muse",
      name: "Modern Muse",
      category: "wedding-gowns",
      subtitle: "Contemporary Couture",
      description:
        "A sculptural bridal silhouette with dramatic proportions and understated elegance.",
      fabric: "Structured Satin",
      color: "Porcelain White",
      craftsmanship: "Sculptural Tailoring",
      silhouette: "Ball Gown",
    }),
  
    // MEHENDI WEAR
  
    createOutfit({
      slug: "olive-garden",
      name: "Olive Garden",
      category: "mehendi-wear",
      subtitle: "Celebration Couture",
      description:
        "Earthy olive tones and botanical embroidery inspired by the beauty of garden celebrations.",
      fabric: "Georgette",
      color: "Olive Green",
      craftsmanship: "Floral Threadwork",
      silhouette: "Lehenga",
    }),
  
    createOutfit({
      slug: "marigold-bloom",
      name: "Marigold Bloom",
      category: "mehendi-wear",
      subtitle: "Festive Collection",
      description:
        "Vibrant marigold tones bring warmth and character to a beautifully embellished festive ensemble.",
      fabric: "Silk Organza",
      color: "Marigold Yellow",
      craftsmanship: "Floral Embroidery",
      silhouette: "Flared Lehenga",
    }),
  
    createOutfit({
      slug: "rose-garden",
      name: "Rose Garden",
      category: "mehendi-wear",
      subtitle: "Botanical Collection",
      description:
        "Soft rose shades and delicate floral embellishments create a graceful celebration silhouette.",
      fabric: "Organza",
      color: "Pastel Pink",
      craftsmanship: "Botanical Embroidery",
      silhouette: "Lehenga",
    }),
  
    // RECEPTION WEAR
  
    createOutfit({
      slug: "midnight-affair",
      name: "Midnight Affair",
      category: "reception-wear",
      subtitle: "Evening Couture",
      description:
        "A dramatic evening gown combining sophisticated black tones with refined embellishments.",
      fabric: "Embellished Crepe",
      color: "Midnight Black",
      craftsmanship: "Hand Beadwork",
      silhouette: "Evening Gown",
      featured: true,
    }),
  
    createOutfit({
      slug: "golden-hour",
      name: "Golden Hour",
      category: "reception-wear",
      subtitle: "Evening Collection",
      description:
        "Luminous champagne tones and shimmering details designed for elegant evening celebrations.",
      fabric: "Sequined Tulle",
      color: "Champagne Gold",
      craftsmanship: "Sequin Embellishment",
      silhouette: "Evening Gown",
    }),
  
    createOutfit({
      slug: "crimson-affair",
      name: "Crimson Affair",
      category: "reception-wear",
      subtitle: "Signature Evening Wear",
      description:
        "Rich crimson fabric shaped into a beautifully draped contemporary evening silhouette.",
      fabric: "Silk Satin",
      color: "Crimson",
      craftsmanship: "Hand Draping",
      silhouette: "Draped Gown",
    }),
  
    // BRIDESMAID LOOKS
  
    createOutfit({
      slug: "rose-satin",
      name: "Rose Satin",
      category: "bridesmaid-looks",
      subtitle: "Bridesmaid Collection",
      description:
        "Fluid satin and romantic rose tones designed for graceful movement throughout the celebration.",
      fabric: "Satin",
      color: "Dusty Rose",
      craftsmanship: "Precision Tailoring",
      silhouette: "Bridesmaid Gown",
    }),
  
    createOutfit({
      slug: "sage-romance",
      name: "Sage Romance",
      category: "bridesmaid-looks",
      subtitle: "Contemporary Occasion Wear",
      description:
        "Soft sage tones and elegant proportions create a refined bridesmaid ensemble.",
      fabric: "Chiffon",
      color: "Sage Green",
      craftsmanship: "Fine Draping",
      silhouette: "A-Line Gown",
    }),
  
    createOutfit({
      slug: "lavender-grace",
      name: "Lavender Grace",
      category: "bridesmaid-looks",
      subtitle: "Celebration Collection",
      description:
        "Delicate lavender tones complemented by intricate embellishments and a flowing silhouette.",
      fabric: "Organza",
      color: "Lavender",
      craftsmanship: "Floral Embroidery",
      silhouette: "Lehenga",
    }),
  
    // BOUTIQUE WEAR
  
    createOutfit({
      slug: "ivory-heritage",
      name: "Ivory Heritage",
      category: "boutique-wear",
      subtitle: "Contemporary Ethnic Wear",
      description:
        "An elegant ivory ensemble balancing traditional craftsmanship with contemporary refinement.",
      fabric: "Silk Blend",
      color: "Ivory",
      craftsmanship: "Thread Embroidery",
      silhouette: "Anarkali",
    }),
  
    createOutfit({
      slug: "noir-studio",
      name: "Noir Studio",
      category: "boutique-wear",
      subtitle: "Modern Boutique Collection",
      description:
        "A sophisticated black dress with clean lines, considered proportions and exceptional tailoring.",
      fabric: "Crepe",
      color: "Onyx Black",
      craftsmanship: "Precision Tailoring",
      silhouette: "Tailored Dress",
    }),
  
    createOutfit({
      slug: "silken-grace",
      name: "Silken Grace",
      category: "boutique-wear",
      subtitle: "Signature Ethnic Wear",
      description:
        "Rich emerald silk draped into an elegant expression of contemporary Indian fashion.",
      fabric: "Pure Silk",
      color: "Emerald Green",
      craftsmanship: "Hand Finishing",
      silhouette: "Saree",
      featured: true,
    }),
  ].map((outfit) => {
    if (outfit.slug !== "royal-bride") {
      return outfit;
    }
  
    return {
      ...outfit,
      images: [
        ...outfit.images,
        {
          src: `${BASE}/bridal-wear/royal-bride-back.webp`,
          alt: "Royal Bride ensemble back view",
          label: "Back",
        },
        {
          src: `${BASE}/bridal-wear/royal-bride-detail.webp`,
          alt: "Royal Bride antique gold embroidery detail",
          label: "Details",
        },
      ],
    };
  });
  
  export function getCategory(slug: string) {
    return categories.find(
      (category) => category.slug === slug
    );
  }
  
  export function getOutfitsByCategory(
    category: CollectionCategory
  ) {
    return outfits.filter(
      (outfit) => outfit.category === category
    );
  }
  
  export function getOutfit(
    category: string,
    slug: string
  ) {
    return outfits.find(
      (outfit) =>
        outfit.category === category &&
        outfit.slug === slug
    );
  }
  
  export function getFeaturedOutfits() {
    return outfits.filter(
      (outfit) => outfit.featured
    );
  }
  export interface Collection {
    id: string;
    slug: string;
    name: string;
    subtitle: string;
    image: string;
    position: string;
  }
  
  const collectionSubtitles: Record<CollectionCategory, string> = {
    "bridal-wear": "Timeless Bridal Couture",
    "wedding-gowns": "Contemporary Elegance",
    "mehendi-wear": "Joyful Celebrations",
    "reception-wear": "Statement Silhouettes",
    "bridesmaid-looks": "Beautifully Together",
    "boutique-wear": "Signature Fashion",
  };
  
  export const collections: Collection[] = categories.map(
    (category) => ({
      id: category.slug,
      slug: category.slug,
      name: category.name,
      subtitle: collectionSubtitles[category.slug],
      image: category.image,
      position: "center 35%",
    })
  );