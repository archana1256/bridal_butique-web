"use client";

import { useMemo, useState } from "react";

import {
  categories,
  outfits,
} from "@/data/collections";

import CollectionFilter, {
  type CollectionFilterValue,
} from "@/components/collections/CollectionFilter";

import CollectionCard from "@/components/collections/CollectionCard";

export default function CollectionGallery() {
  const [active, setActive] =
    useState<CollectionFilterValue>("all");

  const visibleOutfits = useMemo(() => {
    if (active === "all") {
      return outfits;
    }

    return outfits.filter(
      (outfit) => outfit.category === active
    );
  }, [active]);

  const selectedCategory = categories.find(
    (category) => category.slug === active
  );

  return (
    <section
      id="collection-gallery"
      className="
        scroll-mt-28 bg-porcelain
        pb-20 lg:pb-28
      "
    >
      {/* Gallery introduction */}

      <div
        className="
          mx-auto max-w-[850px]
          px-6 pb-12 pt-16
          text-center lg:pb-16 lg:pt-24
        "
      >
        <div className="mx-auto mb-6 flex w-36 items-center gap-3">
          <span className="h-px flex-1 bg-gold" />

          <svg
            viewBox="0 0 24 30"
            fill="none"
            className="h-7 w-6 text-gold"
            aria-hidden="true"
          >
            <path
              d="M12 1 Q1 15 12 29 Q23 15 12 1Z"
              stroke="currentColor"
            />
            <path
              d="M12 8 Q3 11 12 23 Q21 11 12 8Z"
              stroke="currentColor"
            />
          </svg>

          <span className="h-px flex-1 bg-gold" />
        </div>

        <h2
          className="
            font-display text-[48px]
            font-medium leading-[0.95]
            tracking-[-0.025em]
            text-burgundy
            sm:text-[65px] lg:text-[82px]
          "
        >
          The VELORA Collections
        </h2>

        <p
          className="
            mx-auto mt-6 max-w-[550px]
            text-sm leading-relaxed
            text-onyx/65 sm:text-base
          "
        >
          From intricate Indian craftsmanship to
          contemporary Western silhouettes, discover
          ensembles designed for the occasions that
          become part of your story.
        </p>
      </div>

      {/* Interactive category navigation */}

      <CollectionFilter
        active={active}
        onChange={setActive}
      />

      {/* Outfit gallery */}

      <div
        className="
          mx-auto max-w-[1500px]
          px-5 pt-10
          sm:px-8 lg:px-[5%] lg:pt-16
        "
      >
        <div
          className="
            mb-9 flex flex-wrap
            items-end justify-between
            gap-5 lg:mb-12
          "
        >
          <div>
            <h3
              className="
                font-display text-4xl
                font-medium text-burgundy
                lg:text-5xl
              "
            >
              {selectedCategory?.name ??
                "Explore Every Ensemble"}
            </h3>

            {selectedCategory && (
              <p
                className="
                  mt-3 max-w-lg
                  text-sm leading-relaxed
                  text-onyx/60
                "
              >
                {selectedCategory.description}
              </p>
            )}
          </div>

          <p
            aria-live="polite"
            className="
              text-xs uppercase
              tracking-[0.13em] text-onyx/55
            "
          >
            {visibleOutfits.length} Ensembles
          </p>
        </div>

        <div
          className="
            grid grid-cols-2
            items-start
            gap-x-4 gap-y-10
            sm:gap-x-7 sm:gap-y-12
            lg:grid-cols-3
            lg:gap-x-10 lg:gap-y-16
            xl:gap-x-14
          "
        >
          {visibleOutfits.map((outfit, index) => (
            <CollectionCard
              key={outfit.id}
              outfit={outfit}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}