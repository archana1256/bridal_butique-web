import type {
    CoutureDesign,
    CoutureColor,
    DesignOption,
    GarmentType,
    SilhouetteType,
    NecklineType,
    SleeveType,
  } from "@/types/couture";
  
  export const garmentOptions: DesignOption<GarmentType>[] = [
    {
      id: "lehenga",
      name: "Lehenga",
      description: "Traditional bridal elegance",
    },
    {
      id: "saree",
      name: "Saree",
      description: "Timeless draped couture",
    },
    {
      id: "gown",
      name: "Gown",
      description: "Contemporary Western couture",
    },
    {
      id: "anarkali",
      name: "Anarkali",
      description: "Graceful ethnic silhouettes",
    },
  ];
  
  export const coutureColors: CoutureColor[] = [
    { id: "burgundy", name: "Royal Burgundy", hex: "#49121F" },
    { id: "emerald", name: "Deep Emerald", hex: "#17382A" },
    { id: "ivory", name: "Bridal Ivory", hex: "#EDE5D9" },
    { id: "blush", name: "Dusty Blush", hex: "#C997A5" },
    { id: "gold", name: "Antique Gold", hex: "#B69B61" },
    { id: "black", name: "Midnight Black", hex: "#191919" },
    { id: "red", name: "Bridal Crimson", hex: "#941D30" },
    { id: "lavender", name: "Soft Lavender", hex: "#A99ABF" },
    { id: "sage", name: "Sage Green", hex: "#899B82" },
    { id: "navy", name: "Royal Navy", hex: "#182C49" },
  ];
  
  export const silhouetteOptions: DesignOption<SilhouetteType>[] = [
    { id: "flared", name: "Flared" },
    { id: "a-line", name: "A-Line" },
    { id: "straight", name: "Straight" },
    { id: "ball-gown", name: "Ball Gown" },
    { id: "mermaid", name: "Mermaid" },
  ];
  
  export const necklineOptions: DesignOption<NecklineType>[] = [
    { id: "sweetheart", name: "Sweetheart" },
    { id: "square", name: "Square" },
    { id: "v-neck", name: "V-Neck" },
    { id: "round", name: "Round" },
    { id: "off-shoulder", name: "Off-Shoulder" },
  ];
  
  export const sleeveOptions: DesignOption<SleeveType>[] = [
    { id: "sleeveless", name: "Sleeveless" },
    { id: "short", name: "Short Sleeves" },
    { id: "three-quarter", name: "Three Quarter" },
    { id: "full", name: "Full Sleeves" },
  ];
  
  export const garmentSilhouettes: Record<
    GarmentType,
    SilhouetteType[]
  > = {
    lehenga: ["flared", "a-line", "straight"],
    saree: ["straight"],
    gown: ["a-line", "ball-gown", "mermaid", "straight"],
    anarkali: ["flared", "a-line"],
  };
  
  export const defaultCoutureDesign: CoutureDesign = {
    garment: "lehenga",
    color: "#49121F",
    fabric: "silk",
    silhouette: "flared",
    neckline: "sweetheart",
    sleeves: "short",
    embroidery: "zardozi",
  };