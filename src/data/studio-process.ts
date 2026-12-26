export interface StudioStage {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    image: string;
    details: string[];
  }
  
  export const studioProcess: StudioStage[] = [
    {
      id: "consultation",
      title: "Personal Consultation",
      subtitle: "Every design begins with a conversation.",
      description:
        "We explore your personal style, occasion, inspirations and preferences to establish a creative direction for your ensemble.",
      image: "/images/studio/studio-worktable.webp",
      details: [
        "Personal style discovery",
        "Occasion and requirements",
        "Creative direction",
      ],
    },
    {
      id: "concept",
      title: "Concept & Illustration",
      subtitle: "Transforming imagination into form.",
      description:
        "Your ideas evolve into carefully developed fashion illustrations, exploring proportions, silhouettes and distinctive design elements.",
      image: "/images/studio/design-sketch.webp",
      details: [
        "Fashion illustrations",
        "Silhouette development",
        "Design refinement",
      ],
    },
    {
      id: "fabric",
      title: "Fabric & Colour",
      subtitle: "Discover the character of every textile.",
      description:
        "Explore an expressive selection of luxurious fabrics, colour combinations and textures chosen to complement your individual design.",
      image: "/images/studio/fabric-selection.webp",
      details: [
        "Textile exploration",
        "Colour coordination",
        "Fabric combinations",
      ],
    },
    {
      id: "embroidery",
      title: "Artisan Embroidery",
      subtitle: "Intricate details with individual character.",
      description:
        "Traditional embroidery techniques meet contemporary design through carefully considered motifs, embellishments and decorative compositions.",
      image: "/images/studio/hand-embroidery.webp",
      details: [
        "Motif development",
        "Hand embellishment",
        "Decorative detailing",
      ],
    },
    {
      id: "tailoring",
      title: "Precision Tailoring",
      subtitle: "Crafted with consideration for every detail.",
      description:
        "The selected design takes shape through precise pattern development, garment construction and thoughtful attention to fit and movement.",
      image: "/images/studio/precision-tailoring.webp",
      details: [
        "Pattern construction",
        "Garment assembly",
        "Fit refinement",
      ],
    },
    {
      id: "fitting",
      title: "The Final Fitting",
      subtitle: "An ensemble that belongs to you.",
      description:
        "The finishing stage brings together silhouette, comfort and craftsmanship, with final adjustments to complete your personalized ensemble.",
      image:
        "/images/custom-design/process/final-fitting.webp",
      details: [
        "Personal fitting",
        "Final adjustments",
        "Finishing touches",
      ],
    },
  ];