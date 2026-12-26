import type {
    DesignOption,
    EmbroideryType,
  } from "@/types/couture";
  
  export const embroideryOptions: DesignOption<EmbroideryType>[] = [
    {
      id: "zardozi",
      name: "Zardozi",
      description:
        "Intricate metallic threadwork inspired by traditional bridal craftsmanship.",
      image: "/images/custom-design/embroidery/zardozi.webp",
    },
    {
      id: "floral",
      name: "Floral Threadwork",
      description:
        "Botanical motifs expressed through delicate embroidered patterns.",
      image: "/images/custom-design/embroidery/floral.webp",
    },
    {
      id: "sequins",
      name: "Sequin Work",
      description:
        "Decorative embellishments that reflect light with every movement.",
      image: "/images/custom-design/embroidery/sequins.webp",
    },
    {
      id: "pearlwork",
      name: "Pearlwork",
      description:
        "Refined pearl-inspired embellishments with dimensional detailing.",
      image: "/images/custom-design/embroidery/pearlwork.webp",
    },
    {
      id: "minimal",
      name: "Minimal",
      description:
        "An understated finish emphasizing fabric and silhouette.",
    },
  ];