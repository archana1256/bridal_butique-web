"use client";

import { useState } from "react";
import Image from "next/image";

import { embroideryOptions } from "@/data/embroidery";

const techniques = embroideryOptions.filter(
  (item) => item.image
);

export default function EmbroideryLibrary() {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const [hoveredIndex, setHoveredIndex] =
    useState<number | null>(null);

  const activeIndex =
    hoveredIndex ?? selectedIndex;

  const technique = techniques[activeIndex];

  return (
    <section
      id="embroidery-library"
      className="
        scroll-mt-28
        bg-[#49121F]
        px-5 py-16
        text-[#EDE5D9]
        sm:px-8 sm:py-20
        lg:px-[6%] lg:py-28
      "
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Heading */}

        <div
          className="
            mx-auto mb-12
            max-w-[800px] text-center
            lg:mb-16
          "
        >
          <div
            className="
              mx-auto mb-6 h-px w-20
              bg-[#C4A579]
            "
          />

          <h2
            className="
              font-display
              text-[clamp(3rem,5.5vw,6rem)]
              leading-none
              tracking-[-0.025em]
            "
          >
            The Art of Embellishment
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-relaxed
              text-[#EDE5D9]/70
              sm:text-base
            "
          >
            Discover the intricate techniques
            that transform beautiful textiles
            into expressive works of couture.
          </p>
        </div>

        {/* Expanding gallery */}

        <div
          onPointerLeave={() =>
            setHoveredIndex(null)
          }
          className="
            grid grid-cols-2 gap-3
            lg:flex lg:h-[540px]
            lg:gap-2
            xl:h-[600px]
          "
        >
          {techniques.map((item, index) => {
            const active =
              activeIndex === index;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={
                  selectedIndex === index
                }
                onPointerEnter={(event) => {
                  if (
                    event.pointerType === "mouse"
                  ) {
                    setHoveredIndex(index);
                  }
                }}
                onClick={() => {
                  setSelectedIndex(index);
                  setHoveredIndex(null);
                }}
                className={`
                  group relative
                  min-w-0 cursor-pointer
                  overflow-hidden
                  border
                  text-left
                  transition-[flex,border-color]
                  duration-700
                  ease-[cubic-bezier(0.22,1,0.36,1)]
                  motion-reduce:transition-none
                  aspect-[3/4]
                  lg:aspect-auto
                  ${
                    active
                      ? "border-[#C4A579] lg:flex-[3]"
                      : "border-[#C4A579]/20 lg:flex-1"
                  }
                `}
              >
                <Image
                  src={item.image!}
                  alt={item.name}
                  fill
                  sizes="
                    (max-width: 1023px) 50vw,
                    50vw
                  "
                  className={`
                    object-cover
                    transition-transform
                    duration-1000
                    ${
                      active
                        ? "scale-105"
                        : "scale-100"
                    }
                  `}
                />

                <div
                  className="
                    absolute inset-0
                    bg-linear-to-t
                    from-black/80
                    via-black/10
                    to-transparent
                  "
                />

                <div
                  className="
                    absolute bottom-0
                    left-0 right-0
                    p-4 sm:p-6
                  "
                >
                  <div
                    className={`
                      mb-3 h-px
                      bg-[#C4A579]
                      transition-[width]
                      duration-500
                      ${
                        active
                          ? "w-14"
                          : "w-7"
                      }
                    `}
                  />

                  <h3
                    className="
                      font-display
                      text-2xl leading-tight
                      text-white
                      sm:text-3xl
                    "
                  >
                    {item.name}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active technique information */}

        <div
          className="
            mt-9 grid gap-5
            border-t border-[#C4A579]/30
            pt-8
            lg:grid-cols-[40%_60%]
            lg:items-center
          "
        >
          <h3
            className="
              font-display
              text-[clamp(2.5rem,4vw,4.5rem)]
              leading-none
              text-[#C4A579]
            "
          >
            {technique.name}
          </h3>

          <p
            aria-live="polite"
            className="
              max-w-xl text-sm
              leading-[1.9]
              text-[#EDE5D9]/80
              sm:text-base
              lg:pl-10
            "
          >
            {technique.description}
          </p>
        </div>
      </div>
    </section>
  );
}