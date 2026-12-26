export type GarmentType =
  | "lehenga"
  | "saree"
  | "gown"
  | "anarkali";

export type FabricType =
  | "silk"
  | "velvet"
  | "satin"
  | "organza"
  | "brocade"
  | "lace";

export type SilhouetteType =
  | "flared"
  | "a-line"
  | "straight"
  | "ball-gown"
  | "mermaid";

export type NecklineType =
  | "sweetheart"
  | "square"
  | "v-neck"
  | "round"
  | "off-shoulder";

export type SleeveType =
  | "sleeveless"
  | "short"
  | "three-quarter"
  | "full";

export type EmbroideryType =
  | "zardozi"
  | "floral"
  | "sequins"
  | "pearlwork"
  | "minimal";

export interface CoutureDesign {
  garment: GarmentType;
  color: string;
  fabric: FabricType;
  silhouette: SilhouetteType;
  neckline: NecklineType;
  sleeves: SleeveType;
  embroidery: EmbroideryType;
}

export interface DesignOption<T extends string> {
  id: T;
  name: string;
  description?: string;
  image?: string;
}

export interface CoutureColor {
  id: string;
  name: string;
  hex: string;
}

export interface GarmentProps {
  design: CoutureDesign;
  patternId: string;
  gradientId: string;
}