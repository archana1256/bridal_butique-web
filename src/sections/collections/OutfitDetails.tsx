import Link from "next/link";

import type { Outfit } from "@/types/collection";

import {
  getCategory,
  getOutfitsByCategory,
} from "@/data/collections";

import FittingRoom from "@/components/collections/FittingRoom";
import CollectionCard from "@/components/collections/CollectionCard";

interface OutfitDetailsProps {
  outfit: Outfit;
}

export default function OutfitDetails({
  outfit,
}: OutfitDetailsProps) {
  const category = getCategory(outfit.category);

  const relatedOutfits = getOutfitsByCategory(
    outfit.category
  ).filter((item) => item.id !== outfit.id);

  const specifications = [
    {
      label: "Fabric",
      value: outfit.fabric,
    },
    {
      label: "Colour",
      value: outfit.color,
    },
    {
      label: "Craftsmanship",
      value: outfit.craftsmanship,
    },
    {
      label: "Silhouette",
      value: outfit.silhouette,
    },
    {
      label: "Availability",
      value: outfit.availability,
    },
  ];

  return (
    <main className="bg-porcelain">
      <div
        className="
          mx-auto max-w-[1500px]
          px-5 pb-20 pt-8
          sm:px-8 lg:px-[5%] lg:pt-12
        "
      >
        {/* Breadcrumb navigation */}

        <nav
          aria-label="Breadcrumb"
          className="
            mb-8 flex flex-wrap items-center
            gap-3 text-xs text-onyx/55
          "
        >
          <Link
            href="/collections"
            className="hover:text-burgundy"
          >
            Collections
          </Link>

          <span>/</span>

          <Link
            href={`/collections/${outfit.category}`}
            className="hover:text-burgundy"
          >
            {category?.name}
          </Link>

          <span>/</span>

          <span className="text-burgundy">
            {outfit.name}
          </span>
        </nav>

        <div
          className="
            grid items-start gap-10
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-16 xl:gap-24
          "
        >
          <FittingRoom outfit={outfit} />

          {/* Garment information */}

          <div className="lg:py-8">
            <p
              className="
                text-xs uppercase
                tracking-[0.14em]
                text-burgundy/65
              "
            >
              {category?.name}
            </p>

            <h1
              className="
                mt-4 font-display
                text-[58px] font-medium
                leading-[0.95]
                text-burgundy
                sm:text-[76px]
                xl:text-[94px]
              "
            >
              {outfit.name}
            </h1>

            <p
              className="
                mt-5 font-display text-2xl
                text-onyx/65
              "
            >
              {outfit.subtitle}
            </p>

            <div className="my-8 h-px w-24 bg-gold" />

            <p
              className="
                text-[15px] leading-[1.9]
                text-onyx/70
              "
            >
              {outfit.description}
            </p>

            {/* Garment specifications */}

            <dl className="mt-10 border-t border-gold/30">
              {specifications.map((item) => (
                <div
                  key={item.label}
                  className="
                    grid grid-cols-[1fr_1.4fr]
                    gap-4 border-b
                    border-gold/30 py-5
                    text-sm
                  "
                >
                  <dt className="text-onyx/55">
                    {item.label}
                  </dt>

                  <dd className="text-burgundy">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/appointment"
              className="
                mt-10 flex min-h-14
                items-center justify-center
                bg-burgundy px-8 py-5
                text-xs font-medium
                uppercase tracking-[0.14em]
                text-porcelain
                transition-colors
                hover:bg-emerald
              "
            >
              Book a Private Fitting
            </Link>

            <Link
              href="/custom-design"
              className="
                mt-4 flex min-h-14
                items-center justify-center
                border border-burgundy
                px-8 py-5 text-xs
                font-medium uppercase
                tracking-[0.14em]
                text-burgundy
                transition-colors
                hover:bg-burgundy
                hover:text-porcelain
              "
            >
              Explore Custom Design
            </Link>
          </div>
        </div>
      </div>

      {/* Related ensembles */}

      {relatedOutfits.length > 0 && (
        <section
          className="
            border-t border-gold/30
            px-5 py-16 lg:py-24
          "
        >
          <div className="mx-auto max-w-[1000px]">
            <h2
              className="
                mb-12 text-center
                font-display text-5xl
                text-burgundy lg:text-6xl
              "
            >
              You May Also Adore
            </h2>

            <div
              className="
                grid grid-cols-2
                gap-5 sm:gap-10
              "
            >
              {relatedOutfits.map((item) => (
                <CollectionCard
                  key={item.id}
                  outfit={item}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}