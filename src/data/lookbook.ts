export interface LookbookEntry {
    id: string;
    title: string;
    category: string;
    image: string;
    description: string;
    size: "large" | "medium" | "small";
    position: string;
  }
  
  export const lookbook: LookbookEntry[] = [
    {
      id: "royal-bride",
      title: "The Royal Bride",
      category: "Bridal Couture",
      image: "/images/lookbook/royal-bride.webp",
      description:
        "Rich bridal silhouettes inspired by heritage and traditional craftsmanship.",
      size: "large",
      position: "center 35%",
    },
    {
      id: "embroidery-detail",
      title: "Intricate Details",
      category: "Craftsmanship",
      image: "/images/lookbook/embroidery-detail.webp",
      description:
        "A closer appreciation of embroidery, texture and delicate embellishments.",
      size: "small",
      position: "center",
    },
    {
      id: "modern-romance",
      title: "Modern Romance",
      category: "Western Bridal",
      image: "/images/lookbook/modern-romance.webp",
      description:
        "Contemporary bridal silhouettes with an enduring sense of romance.",
      size: "large",
      position: "center 35%",
    },
    {
      id: "timeless-heritage",
      title: "Timeless Heritage",
      category: "Ethnic Couture",
      image: "/images/lookbook/timeless-heritage.webp",
      description:
        "Traditional elegance expressed through refined contemporary styling.",
      size: "medium",
      position: "center 30%",
    },
    {
      id: "golden-hour",
      title: "Golden Hour",
      category: "Reception Wear",
      image: "/images/lookbook/golden-hour.webp",
      description:
        "Luminous textures and sophisticated silhouettes for memorable evenings.",
      size: "large",
      position: "center 35%",
    },
    {
      id: "after-hours",
      title: "After Hours",
      category: "Evening Wear",
      image: "/images/lookbook/after-hours.webp",
      description:
        "Confident evening ensembles with distinctive contemporary character.",
      size: "medium",
      position: "center 30%",
    },
    {
      id: "soft-celebrations",
      title: "Soft Celebrations",
      category: "Occasion Wear",
      image: "/images/lookbook/soft-celebrations.webp",
      description:
        "Delicate palettes and graceful silhouettes for cherished celebrations.",
      size: "large",
      position: "center 35%",
    },
    {
      id: "finishing-touches",
      title: "Finishing Touches",
      category: "Bridal Details",
      image: "/images/lookbook/finishing-touches.webp",
      description:
        "Thoughtfully considered details that complete the bridal ensemble.",
      size: "small",
      position: "center",
    },
  ];