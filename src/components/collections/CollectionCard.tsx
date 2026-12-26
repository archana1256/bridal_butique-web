import Image from "next/image";
import Link from "next/link";
import type { Outfit } from "@/types/collection";

interface CollectionCardProps {
  outfit: Outfit;
  index?: number;
}

export default function CollectionCard({
  outfit,
  index = 0,
}: CollectionCardProps) {
  return (
    <article
      className={`
        min-w-0
        ${index % 3 === 1 ? "lg:mt-16" : ""}
      `}
    >
      <Link
        href={`/collections/${outfit.category}/${outfit.slug}`}
        className="group block"
      >
        {/* Fashion photograph */}

        <div
          className="
            relative aspect-[3/4]
            overflow-hidden bg-emerald
          "
        >
          <Image
            src={outfit.image}
            alt={outfit.name}
            fill
            sizes="
              (max-width: 639px) 48vw,
              (max-width: 1023px) 45vw,
              30vw
            "
            className="
              object-cover object-center
              transition-transform duration-700
              ease-out group-hover:scale-[1.055]
            "
          />

          {/* Photograph frame */}

          <div
            className="
              pointer-events-none
              absolute inset-3
              border border-white/0
              transition-colors duration-500
              group-hover:border-white/50
            "
          />

          {/* Desktop hover action */}

          <div
            className="
              absolute inset-x-4 bottom-4
              hidden translate-y-3
              bg-porcelain px-5 py-4
              text-center text-[11px]
              font-medium uppercase
              tracking-[0.16em]
              text-burgundy opacity-0
              transition-all duration-500
              group-hover:translate-y-0
              group-hover:opacity-100
              lg:block
            "
          >
            Discover Ensemble
          </div>
        </div>

        {/* Outfit information */}

        <div className="pt-4 sm:pt-5">
          <div
            className="
              flex flex-wrap items-baseline
              justify-between gap-1
            "
          >
            <h3
              className="
                font-display
                text-[25px] font-medium
                leading-tight text-burgundy
                sm:text-3xl lg:text-[36px]
              "
            >
              {outfit.name}
            </h3>

            <span
              className="
                hidden text-[10px]
                uppercase tracking-[0.12em]
                text-onyx/50 xl:block
              "
            >
              {outfit.availability}
            </span>
          </div>

          <p
            className="
              mt-1 text-[11px]
              leading-relaxed text-onyx/60
              sm:text-sm
            "
          >
            {outfit.subtitle}
          </p>

          <div className="mt-4 h-px bg-gold/30">
            <div
              className="
                h-full w-full origin-left
                scale-x-0 bg-burgundy
                transition-transform duration-500
                group-hover:scale-x-100
              "
            />
          </div>
        </div>
      </Link>
    </article>
  );
}