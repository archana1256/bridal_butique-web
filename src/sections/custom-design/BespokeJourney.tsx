"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import ProcessNavigator from "@/components/studio/ProcessNavigator";

import {
  studioProcess,
} from "@/data/studio-process";

import {
  animateStudioStage,
} from "@/animations/studio.animation";

gsap.registerPlugin(useGSAP);

export default function BespokeJourney() {
  const root = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const stage = studioProcess[activeIndex];

  useGSAP(
    () => {
      if (!root.current) return;

      return animateStudioStage(root.current);
    },
    {
      scope: root,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      id="bespoke-journey"
      className="
        scroll-mt-28
        bg-[#FAF9F7]
        px-5 py-16
        sm:px-8 sm:py-20
        lg:px-[6%] lg:py-28
      "
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Section heading */}

        <div className="mx-auto mb-12 max-w-[760px] text-center">
          <div
            className="
              mx-auto mb-6
              h-px w-20
              bg-[#C4A579]
            "
          />

          <h2
            className="
              font-display
              text-[clamp(3rem,5.5vw,6rem)]
              leading-none
              tracking-[-0.025em]
              text-[#49121F]
            "
          >
            The Art of Bespoke
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[520px]
              text-sm leading-relaxed
              text-[#101410]/65
              sm:text-base
            "
          >
            Discover the creative journey behind
            a personalized ensemble, from your
            first inspiration to the finishing
            touches.
          </p>
        </div>

        <ProcessNavigator
          activeIndex={activeIndex}
          onChange={setActiveIndex}
        />

        {/* Active process */}

        <div
          ref={root}
          className="
            mt-8 grid items-center
            gap-9
            lg:mt-12
            lg:grid-cols-[55%_45%]
            lg:gap-0
          "
        >
          <div
            data-stage-image
            className="
              relative aspect-[4/3]
              overflow-hidden
              bg-[#17382A]
              lg:aspect-[5/4]
            "
          >
            <Image
              key={stage.image}
              data-stage-photo
              src={stage.image}
              alt={stage.title}
              fill
              sizes="
                (max-width: 1023px) 100vw,
                50vw
              "
              className="object-cover"
            />
          </div>

          <div
            aria-live="polite"
            className="
              px-2 pb-5
              sm:px-5
              lg:px-[12%] lg:py-10
            "
          >
            <h3
              data-stage-title
              className="
                font-display
                text-[clamp(2.8rem,4.2vw,5rem)]
                leading-[0.98]
                text-[#49121F]
              "
            >
              {stage.title}
            </h3>

            <div
              className="
                my-6 h-px w-16
                bg-[#C4A579]
              "
            />

            <p
              data-stage-copy
              className="
                font-display text-2xl
                leading-snug
                text-[#17382A]
              "
            >
              {stage.subtitle}
            </p>

            <p
              data-stage-copy
              className="
                mt-4 text-sm
                leading-[1.9]
                text-[#101410]/70
                sm:text-base
              "
            >
              {stage.description}
            </p>

            <div className="mt-7">
              {stage.details.map((detail) => (
                <div
                  key={detail}
                  data-stage-copy
                  className="
                    flex items-center
                    gap-3 border-b
                    border-[#C4A579]/30
                    py-3.5 text-sm
                    text-[#49121F]
                  "
                >
                  <span
                    className="
                      h-px w-5
                      bg-[#C4A579]
                    "
                  />

                  {detail}
                </div>
              ))}
            </div>

            {/* Navigation controls */}

            <div
              className="
                mt-8 flex items-center
                gap-3
              "
            >
              <button
                type="button"
                aria-label="Previous design stage"
                disabled={activeIndex === 0}
                onClick={() =>
                  setActiveIndex((previous) =>
                    Math.max(0, previous - 1)
                  )
                }
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-[#49121F]
                  text-[#49121F]
                  transition-colors
                  hover:bg-[#49121F]
                  hover:text-white
                  disabled:cursor-not-allowed
                  disabled:opacity-25
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M19 12H5M11 6L5 12L11 18" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="Next design stage"
                disabled={
                  activeIndex === studioProcess.length - 1
                }
                onClick={() =>
                  setActiveIndex((previous) =>
                    Math.min(
                      studioProcess.length - 1,
                      previous + 1
                    )
                  )
                }
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-[#49121F]
                  text-[#49121F]
                  transition-colors
                  hover:bg-[#49121F]
                  hover:text-white
                  disabled:cursor-not-allowed
                  disabled:opacity-25
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M5 12H19M13 6L19 12L13 18" />
                </svg>
              </button>

              <div
                className="
                  ml-3 h-px flex-1
                  overflow-hidden
                  bg-[#49121F]/15
                "
              >
                <div
                  className="
                    h-full bg-[#49121F]
                    transition-[width]
                    duration-500
                  "
                  style={{
                    width: `${
                      ((activeIndex + 1) /
                        studioProcess.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}