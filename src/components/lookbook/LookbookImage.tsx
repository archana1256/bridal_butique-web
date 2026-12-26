import Image from "next/image";
import { Expand } from "lucide-react";
import type { LookbookEntry } from "@/data/lookbook";

interface LookbookImageProps {
  entry: LookbookEntry;
  onOpen: () => void;
}

export default function LookbookImage({
  entry,
  onOpen,
}: LookbookImageProps) {
  return (
    <article
      data-lookbook-item
      className="
        relative shrink-0 snap-start
        w-[220px]
        sm:w-[250px]
        md:w-[270px]
        lg:w-[280px]
        xl:w-[310px]
        2xl:w-[340px]
      "
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${entry.title}`}
        className="
          group block w-full
          text-center
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-gold
        "
      >
        {/* Circular photograph frame */}

        <div
          className="
            relative aspect-square w-full
            rounded-full
            border border-gold/50
            p-[6px]
            transition-colors duration-500
            group-hover:border-gold
          "
        >
          {/* Circular image mask */}

          <div
            className="
              relative h-full w-full
              overflow-hidden
              rounded-full
              bg-emerald-light
            "
          >
            <div
              data-lookbook-parallax
              className="
                absolute -inset-x-4 inset-y-0
              "
            >
              <Image
                src={entry.image}
                alt={entry.title}
                fill
                draggable={false}
                sizes="
                  (max-width: 639px) 220px,
                  (max-width: 1023px) 270px,
                  (max-width: 1535px) 310px,
                  340px
                "
                style={{
                  objectPosition: entry.position,
                }}
                className="
                  object-cover
                  transition-transform
                  duration-700
                  ease-out
                  motion-safe:group-hover:scale-110
                "
              />
            </div>

            {/* Subtle hover overlay */}

            <div
              className="
                pointer-events-none
                absolute inset-0
                rounded-full
                bg-black/0
                transition-colors duration-500
                group-hover:bg-black/15
              "
            />

            {/* Fullscreen preview icon */}

            <span
              className="
                absolute left-1/2 top-1/2
                flex h-12 w-12
                -translate-x-1/2
                -translate-y-1/2
                items-center justify-center
                rounded-full
                border border-gold/70
                bg-emerald/85
                text-ivory
                opacity-100
                transition-all duration-300
                lg:scale-75 lg:opacity-0
                lg:group-hover:scale-100
                lg:group-hover:opacity-100
                lg:group-focus-visible:scale-100
                lg:group-focus-visible:opacity-100
              "
            >
              <Expand
                size={19}
                strokeWidth={1.3}
              />
            </span>
          </div>

          {/* Secondary circular outline */}

          <div
            className="
              pointer-events-none
              absolute -inset-[5px]
              rounded-full
              border border-gold/0
              transition-colors duration-500
              group-hover:border-gold/35
            "
          />
        </div>

        {/* Editorial caption */}

        <div className="mt-6 px-2">
          <h3
            className="
              font-display
              text-[28px]
              font-medium
              leading-tight
              text-ivory
              transition-colors duration-300
              group-hover:text-gold
              lg:text-[30px]
              xl:text-[33px]
            "
          >
            {entry.title}
          </h3>

          <p
            className="
              mt-2
              text-[10px]
              uppercase
              tracking-[0.15em]
              text-gold/80
            "
          >
            {entry.category}
          </p>

          {/* Animated underline */}

          <span
            className="
              mx-auto mt-4 block
              h-px w-8
              bg-gold/60
              transition-all duration-500
              group-hover:w-16
            "
          />
        </div>
      </button>
    </article>
  );
}