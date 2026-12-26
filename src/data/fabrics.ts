import type {
    DesignOption,
    FabricType,
  } from "@/types/couture";
  
  export const fabricOptions: DesignOption<FabricType>[] = [
    {
      id: "silk",
      name: "Pure Silk",
      description:
        "A lustrous textile with elegant movement and a smooth finish.",
      image: "/images/custom-design/fabrics/silk.webp",
    },
    {
      id: "velvet",
      name: "Velvet",
      description:
        "Rich texture and depth for expressive ceremonial ensembles.",
      image: "/images/custom-design/fabrics/velvet.webp",
    },
    {
      id: "satin",
      name: "Satin",
      description:
        "A flowing textile with a polished and luminous surface.",
      image: "/images/custom-design/fabrics/satin.webp",
    },
    {
      id: "organza",
      name: "Organza",
      description:
        "Lightweight, translucent fabric with sculptural volume.",
      image: "/images/custom-design/fabrics/organza.webp",
    },
    {
      id: "brocade",
      name: "Brocade",
      description:
        "Intricately woven patterns inspired by traditional craftsmanship.",
      image: "/images/custom-design/fabrics/brocade.webp",
    },
    {
      id: "lace",
      name: "Lace",
      description:
        "Delicate openwork patterns for romantic couture detailing.",
      image: "/images/custom-design/fabrics/lace.webp",
    },
  ];