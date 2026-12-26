import Image from "next/image";
import Link from "next/link";
import type { Collection } from "@/data/collections";

interface CollectionArchProps {
  collection: Collection;
}

export default function CollectionArch({
  collection,
}: CollectionArchProps) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      data-collection-item
      className="
        group relative block
        min-w-0
        text-center
        outline-none
      "
    >
      {/* Outer architectural frame */}

      <div
        className="
          relative
          aspect-[3/4.7]
          w-full
          rounded-t-[50%]
          border border-gold/50
          p-[5px]
          sm:p-[6px]
        "
      >
        {/* Photograph mask */}

        <div
          className="
            relative h-full w-full
            overflow-hidden
            rounded-t-[50%]
            bg-emerald
          "
        >
          <div
            data-collection-image
            className="absolute inset-0"
          >
            <Image
              src={collection.image}
              alt={collection.name}
              fill
              sizes="
                (max-width: 639px) 48vw,
                (max-width: 1023px) 30vw,
                16vw
              "
              style={{
                objectPosition: collection.position,
              }}
              className="object-cover"
            />
          </div>

          {/* Subtle photographic depth */}

          <div
            className="
              pointer-events-none
              absolute inset-0
              bg-linear-to-t
              from-onyx/15
              via-transparent
              to-transparent
            "
          />
        </div>

        {/* Animated golden arch outline */}

        <svg
          viewBox="0 0 200 314"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            h-full w-full
          "
        >
          <path
            data-collection-outline
            d="
              M 1 313
              L 1 157
              C 1 70.84 45.32 1 100 1
              C 154.68 1 199 70.84 199 157
              L 199 313
              Z
            "
            stroke="#C4A579"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            opacity="0"
          />
        </svg>
      </div>

      {/* Collection name */}

      <div className="relative mt-5 px-1">
        <h3
          data-collection-title
          className="
            font-display
            text-[23px]
            font-semibold
            leading-tight
            text-burgundy
            sm:text-[25px]
            lg:text-[22px]
            xl:text-[27px]
            2xl:text-[30px]
          "
        >
          {collection.name}
        </h3>

        <p
          className="
            mt-1.5
            text-[11px]
            font-normal
            tracking-[0.04em]
            text-onyx/65
            xl:text-[12px]
          "
        >
          {collection.subtitle}
        </p>

        {/* Animated underline */}

        <span
          data-collection-underline
          className="
            mx-auto mt-3 block
            h-px w-12
            scale-x-0
            bg-gold
          "
        />
      </div>
    </Link>
  );
}