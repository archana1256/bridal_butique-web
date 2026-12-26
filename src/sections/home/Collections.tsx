"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { collections } from "@/data/collections";
import CollectionArch from "@/components/collections/CollectionArch";
import { animateCollections } from "@/animations/collections.animation";

gsap.registerPlugin(useGSAP);

export default function Collections() {
  const root = useRef<HTMLElement>(null);

  const gallery = useRef<HTMLDivElement>(null);

  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  useGSAP(
    () => {
      if (!root.current) return;

      return animateCollections(root.current);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="collections"
      className="
        relative
        overflow-hidden
        bg-porcelain
        px-5
        py-14
        sm:px-8 sm:py-16
        lg:px-[4%] lg:py-20
        xl:py-24
      "
    >
      <div className="mx-auto max-w-[1700px]">

        {/* Section heading */}

        <div
          className="
            relative
            mx-auto mb-10
            max-w-[760px]
            text-center
            lg:mb-12
          "
        >
          {/* Decorative ornament */}

          <svg
            viewBox="0 0 160 28"
            fill="none"
            aria-hidden="true"
            className="mx-auto mb-3 h-7 w-40"
          >
            <g
              stroke="#C4A579"
              strokeWidth="0.9"
            >
              <path d="M0 14 H62" />
              <path d="M98 14 H160" />

              <path
                d="
                  M80 2
                  Q68 14 80 26
                  Q92 14 80 2
                  Z
                "
              />

              <path
                d="
                  M80 20
                  Q62 18 64 7
                  Q76 7 80 20
                "
              />

              <path
                d="
                  M80 20
                  Q98 18 96 7
                  Q84 7 80 20
                "
              />
            </g>
          </svg>

          <h2
            className="
              font-display
              text-[46px]
              font-medium
              leading-none
              tracking-[-0.025em]
              text-burgundy
              sm:text-[56px]
              lg:text-[65px]
              xl:text-[72px]
            "
          >
            Our Collections
          </h2>

          <p
            className="
              mx-auto mt-4
              max-w-[470px]
              text-sm
              leading-relaxed
              text-onyx/65
              lg:text-base
            "
          >
            Discover beautifully crafted silhouettes
            for every celebration and every chapter
            of your story.
          </p>
        </div>

        {/* Collection gallery */}

        <div
          ref={gallery}
          data-lenis-prevent
          onPointerDown={(event) => {
            const element = gallery.current;

            if (
              !element ||
              event.pointerType !== "mouse" ||
              event.button !== 0 ||
              element.scrollWidth <= element.clientWidth
            ) {
              return;
            }

            drag.current = {
              active: true,
              moved: false,
              startX: event.clientX,
              scrollLeft: element.scrollLeft,
            };
          }}
          onPointerMove={(event) => {
            const element = gallery.current;

            if (!element || !drag.current.active) {
              return;
            }

            const distance =
              event.clientX - drag.current.startX;

            if (Math.abs(distance) > 5) {
              drag.current.moved = true;

              element.setPointerCapture(
                event.pointerId
              );

              element.style.scrollSnapType = "none";

              element.style.cursor = "grabbing";

              element.scrollLeft =
                drag.current.scrollLeft - distance;
            }
          }}
          onPointerUp={() => {
            drag.current.active = false;

            if (gallery.current) {
              gallery.current.style.scrollSnapType = "";
              gallery.current.style.cursor = "";
            }
          }}
          onPointerCancel={() => {
            drag.current.active = false;

            if (gallery.current) {
              gallery.current.style.scrollSnapType = "";
              gallery.current.style.cursor = "";
            }
          }}
          onPointerLeave={() => {
            if (!drag.current.moved) {
              drag.current.active = false;
            }
          }}
          onDragStart={(event) => {
            event.preventDefault();
          }}
          onClickCapture={(event) => {
            if (drag.current.moved) {
              event.preventDefault();
              event.stopPropagation();

              drag.current.moved = false;
            }
          }}
          className="
            flex
            snap-x snap-mandatory
            select-none
            gap-4
            overflow-x-auto
            pb-5
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:gap-5
            lg:grid
            lg:grid-cols-6
            lg:gap-4
            lg:overflow-visible
            xl:gap-6
            2xl:gap-8
          "
        >
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="
                w-[47%]
                shrink-0
                snap-start
                sm:w-[30%]
                lg:w-auto
              "
            >
              <CollectionArch
                collection={collection}
              />
            </div>
          ))}
        </div>

        {/* Mobile gallery instruction */}

        <p
          className="
            mt-2
            text-center
            text-[11px]
            uppercase
            tracking-[0.15em]
            text-burgundy/60
            lg:hidden
          "
        >
          Swipe to explore collections
        </p>

        {/* View all collections */}

        <div className="mt-9 text-center lg:mt-10">
          <Link
            href="/collections"
            className="
              group relative
              inline-flex
              min-h-[48px]
              items-center justify-center
              overflow-hidden
              border border-burgundy
              px-9 py-3.5
              text-[11px]
              font-medium uppercase
              tracking-[0.17em]
              text-burgundy
              transition-colors duration-500
              hover:text-porcelain
            "
          >
            <span
              className="
                absolute inset-0
                origin-left
                scale-x-0
                bg-burgundy
                transition-transform
                duration-500
                group-hover:scale-x-100
              "
            />

            <span className="relative">
              View All Collections
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}