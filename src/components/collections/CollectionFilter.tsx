"use client";

import { categories, outfits } from "@/data/collections";
import type { CollectionCategory } from "@/types/collection";

export type CollectionFilterValue = "all" | CollectionCategory;

interface CollectionFilterProps {
  active: CollectionFilterValue;
  onChange: (value: CollectionFilterValue) => void;
}

export default function CollectionFilter({
  active,
  onChange,
}: CollectionFilterProps) {
  const filters = [
    {
      slug: "all" as const,
      name: "All Collections",
      count: outfits.length,
    },
    ...categories.map((category) => ({
      slug: category.slug,
      name: category.name,
      count: outfits.filter(
        (outfit) => outfit.category === category.slug
      ).length,
    })),
  ];

  return (
    <nav
      aria-label="Filter collections"
      className="
        sticky top-0 z-30
        border-y border-gold/30
        bg-porcelain
      "
    >
      <div
        data-lenis-prevent
        className="
          mx-auto flex max-w-[1600px]
          items-center gap-7
          overflow-x-auto
          px-5 sm:px-8 lg:justify-center
          lg:gap-9
          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden
        "
      >
        {filters.map((filter) => (
          <button
            key={filter.slug}
            type="button"
            aria-pressed={active === filter.slug}
            onClick={() => onChange(filter.slug)}
            className={`
              relative flex shrink-0 cursor-pointer
              items-center gap-2
              whitespace-nowrap py-6
              text-[12px] font-medium
              tracking-[0.035em]
              transition-colors duration-300
              sm:text-sm
              ${
                active === filter.slug
                  ? "text-burgundy"
                  : "text-onyx/55 hover:text-burgundy"
              }
            `}
          >
            {filter.name}

            <span className="text-[10px] text-onyx/45">
              {String(filter.count).padStart(2, "0")}
            </span>

            <span
              className={`
                absolute inset-x-0 bottom-0
                h-[2px] origin-center
                bg-burgundy
                transition-transform duration-300
                ${
                  active === filter.slug
                    ? "scale-x-100"
                    : "scale-x-0"
                }
              `}
            />
          </button>
        ))}
      </div>
    </nav>
  );
}