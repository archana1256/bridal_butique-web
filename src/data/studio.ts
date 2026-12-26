export interface StudioService {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    position: string;
  }
  
  export const studioOverview = {
    image: "/images/studio/studio-worktable.webp",
    title: "The VELORA Atelier",
    subtitle: "Where your vision takes form",
    position: "center",
  };
  
  export const studioServices: StudioService[] = [
    {
      id: "personalized-design",
      title: "Personalized Design",
      subtitle: "Your inspiration, translated into couture.",
      description:
        "Work with our design studio to explore silhouettes, necklines, sleeves and intricate details that reflect your individual style.",
      image: "/images/studio/design-sketch.webp",
      position: "center",
    },
    {
      id: "fabric-selection",
      title: "Fabric Selection",
      subtitle: "Exceptional textures, thoughtfully selected.",
      description:
        "Discover luxurious silks, rich velvets, delicate organza and carefully selected fabrics suited to your occasion and personal preferences.",
      image: "/images/studio/fabric-selection.webp",
      position: "center",
    },
    {
      id: "hand-embroidery",
      title: "Hand Embroidery",
      subtitle: "Artistry woven into every detail.",
      description:
        "Explore traditional zari, intricate threadwork, delicate beadwork and contemporary embellishments that bring your ensemble to life.",
      image: "/images/studio/hand-embroidery.webp",
      position: "center",
    },
    {
      id: "precision-tailoring",
      title: "Precision Tailoring",
      subtitle: "Beautifully tailored to your individuality.",
      description:
        "Experience personalized measurements and private fittings, refining the proportions, movement and comfort of your bespoke ensemble.",
      image: "/images/studio/precision-tailoring.webp",
      position: "center 35%",
    },
  ];