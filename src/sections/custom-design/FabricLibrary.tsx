"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { fabricOptions } from "@/data/fabrics";

import FabricMagnifier from
  "@/components/studio/FabricMagnifier";

gsap.registerPlugin(useGSAP);

export default function FabricLibrary() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const root = useRef<HTMLDivElement>(null);

  const fabric = fabricOptions[activeIndex];

  useGSAP(
    () => {
      if (!root.current) return;

      if (
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }

      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .fromTo(
          "[data-fabric-main]",
          {
            clipPath: "inset(0% 100% 0% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.8,
          },
          0
        )
        .from(
          "[data-fabric-title]",
          {
            yPercent: 110,
            duration: 0.75,
          },
          0.1
        )
        .from(
          "[data-fabric-description]",
          {
            y: 12,
            duration: 0.7,
          },
          0.25
        );
    },
    {
      scope: root,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      id="fabric-library"
      className="
        scroll-mt-28
        bg-[#0C2119]
        px-5 py-16
        text-[#EDE5D9]
        sm:px-8 sm:py-20
        lg:px-[6%] lg:py-28
      "
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Section heading */}

        <div
          className="
            mx-auto mb-12
            max-w-[850px] text-center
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
            The Language of Textiles
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-relaxed
              text-[#EDE5D9]/70
              sm:text-base
            "
          >
            Discover the distinctive textures,
            graceful movement and individual
            character of the fabrics that
            inspire our couture.
          </p>
        </div>

        <div
          ref={root}
          className="
            grid items-center gap-10
            lg:grid-cols-[55%_45%]
            lg:gap-0
          "
        >
          {/* Main textile photograph */}

          <div className="relative">
            <div
              className="
                pointer-events-none
                absolute -left-3 -top-3
                hidden h-full w-full
                border border-[#C4A579]/40
                lg:block
              "
            />

            <div data-fabric-main>
              <FabricMagnifier
                key={fabric.id}
                src={fabric.image!}
                alt={fabric.name}
                className="
                  aspect-square
                  lg:aspect-[5/4]
                "
              />
            </div>
          </div>

          {/* Fabric information */}

          <div
            className="
              lg:px-[12%]
            "
          >
            <div aria-live="polite">
              <div className="overflow-hidden pb-2">
                <h3
                  data-fabric-title
                  className="
                    font-display
                    text-[clamp(3rem,4.5vw,5rem)]
                    leading-none
                    text-[#EDE5D9]
                  "
                >
                  {fabric.name}
                </h3>
              </div>

              <div
                className="
                  my-5 h-px w-16
                  bg-[#C4A579]
                "
              />

              <p
                data-fabric-description
                className="
                  min-h-[70px]
                  text-sm leading-[1.9]
                  text-[#EDE5D9]/75
                  sm:text-base
                "
              >
                {fabric.description}
              </p>
            </div>

            <p
              className="
                mb-5 mt-8 text-[11px]
                uppercase tracking-[0.18em]
                text-[#C4A579]
              "
            >
              Explore Our Textiles
            </p>

            {/* Photographic swatches */}

            <div className="grid grid-cols-3 gap-4">
              {fabricOptions.map((item, index) => {
                const active =
                  index === activeIndex;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="
                      group cursor-pointer
                      text-left
                    "
                  >
                    <div
                      className={`
                        relative aspect-square
                        overflow-hidden border
                        p-1 transition-colors
                        duration-300
                        ${
                          active
                            ? "border-[#C4A579]"
                            : "border-transparent hover:border-[#C4A579]/50"
                        }
                      `}
                    >
                      <div
                        className="
                          relative h-full w-full
                          overflow-hidden
                        "
                      >
                        <Image
                          src={item.image!}
                          alt={item.name}
                          fill
                          sizes="150px"
                          className="
                            object-cover
                            transition-transform
                            duration-700
                            group-hover:scale-110
                          "
                        />
                      </div>
                    </div>

                    <span
                      className={`
                        mt-2 block text-center
                        font-display text-lg
                        transition-colors
                        sm:text-xl
                        ${
                          active
                            ? "text-[#C4A579]"
                            : "text-[#EDE5D9]/70"
                        }
                      `}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <p
              className="
                mt-7 text-xs
                leading-relaxed
                text-[#EDE5D9]/50
              "
            >
              Explore the photograph to
              appreciate the finer details
              of each textile.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}