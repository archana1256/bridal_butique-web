"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const craftsmanship = [
  {
    title: "Handcrafted Details",
    description:
      "Intricate embellishments inspired by generations of artistry.",
  },
  {
    title: "Considered Design",
    description:
      "Every silhouette developed with individuality and elegance in mind.",
  },
  {
    title: "Exceptional Craft",
    description:
      "Thoughtful construction, refined finishing and attention to detail.",
  },
];

export default function BehindTheSeams() {
  const root = useRef<HTMLElement>(null);
  const photograph = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!root.current || !photograph.current) {
        return;
      }

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            photograph.current,
            {
              yPercent: -5,
            },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="craftsmanship"
      className="
        relative overflow-hidden
        bg-[#0C2119]
        text-[#EDE5D9]
      "
    >
      {/* Cinematic photography */}

      <div
        className="
          relative isolate
          flex min-h-[520px]
          items-center justify-center
          overflow-hidden
          px-6 py-20
          sm:min-h-[600px]
          lg:min-h-[700px]
          xl:min-h-[780px]
        "
      >
        <div
          ref={photograph}
          className="
            absolute -inset-y-[12%]
            inset-x-0 -z-20
          "
        >
          <Image
            src="/images/custom-design/craftsmanship/atelier-craftsmanship.webp"
            alt="Artisans working on intricate bridal couture"
            fill
            sizes="100vw"
            className="
              object-cover
              object-center
            "
          />
        </div>

        {/* Photographic overlay */}

        <div
          className="
            absolute inset-0 -z-10
            bg-black/50
          "
        />

        {/* Editorial composition */}

        <div
          className="
            relative mx-auto
            w-full max-w-[760px]
            border border-[#C4A579]/60
            bg-[#0C2119]/90
            px-7 py-12 text-center
            sm:px-14 sm:py-16
            lg:px-20 lg:py-20
          "
        >
          {/* VELORA botanical motif */}

          <svg
            viewBox="0 0 60 48"
            fill="none"
            aria-hidden="true"
            className="
              mx-auto mb-7
              h-12 w-16
              text-[#C4A579]
            "
          >
            <g
              stroke="currentColor"
              strokeWidth="0.9"
            >
              <path d="M30 40C12 34 5 21 8 10C22 12 29 25 30 40Z" />

              <path d="M30 40C48 34 55 21 52 10C38 12 31 25 30 40Z" />

              <path d="M30 35C15 22 22 9 30 2C38 9 45 22 30 35Z" />

              <path d="M10 46Q30 36 50 46" />
            </g>
          </svg>

          <h2
            className="
              font-display
              text-[clamp(3.2rem,5.8vw,6.5rem)]
              font-normal leading-none
              tracking-[-0.025em]
            "
          >
            Behind the Seams
          </h2>

          <div
            className="
              mx-auto my-7
              h-px w-20
              bg-[#C4A579]
            "
          />

          <p
            className="
              font-display
              text-2xl leading-snug
              text-[#C4A579]
              sm:text-3xl
            "
          >
            The beauty of couture lies in
            the details that cannot be rushed.
          </p>

          <p
            className="
              mx-auto mt-6
              max-w-[490px]
              text-sm leading-[1.9]
              text-[#EDE5D9]/75
              sm:text-base
            "
          >
            From the first delicate stitch
            to the final finishing touch,
            every element reflects a dedication
            to artistry, individuality and
            the enduring beauty of craftsmanship.
          </p>
        </div>
      </div>

      {/* Craftsmanship principles */}

      <div
        className="
          mx-auto grid max-w-[1920px]
          divide-y divide-[#C4A579]/25
          border-t border-[#C4A579]/25
          md:grid-cols-3
          md:divide-x md:divide-y-0
        "
      >
        {craftsmanship.map((item) => (
          <div
            key={item.title}
            className="
              px-7 py-9 text-center
              sm:px-10
              lg:py-12
            "
          >
            <h3
              className="
                font-display
                text-2xl
                text-[#C4A579]
                sm:text-3xl
              "
            >
              {item.title}
            </h3>

            <p
              className="
                mx-auto mt-3
                max-w-[290px]
                text-sm leading-relaxed
                text-[#EDE5D9]/65
              "
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}