"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  animateStudioHero,
} from "@/animations/studio.animation";

gsap.registerPlugin(useGSAP);

export default function StudioHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;

      return animateStudioHero(root.current);
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="
        relative overflow-hidden
        bg-[#0C2119] text-[#EDE5D9]
      "
    >
      <div
        className="
          mx-auto grid max-w-[1920px]
          lg:min-h-[640px]
          lg:grid-cols-[48%_52%]
          xl:min-h-[700px]
        "
      >
        {/* Editorial content */}

        <div
          className="
            relative z-10 flex flex-col
            justify-center
            px-7 py-16
            sm:px-12 sm:py-20
            lg:px-[12%]
            xl:py-24
          "
        >
          <svg
            viewBox="0 0 60 48"
            fill="none"
            aria-hidden="true"
            className="
              mb-8 h-12 w-16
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

          <h1
            className="
              font-display
              text-[clamp(3.8rem,6.4vw,7.5rem)]
              font-normal
              leading-[0.94]
              tracking-[-0.035em]
            "
          >
            {["Designed", "Around You"].map(
              (line) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-2"
                >
                  <span
                    data-studio-hero-line
                    className="block"
                  >
                    {line}
                  </span>
                </span>
              )
            )}
          </h1>

          <div
            data-studio-hero-rule
            className="
              my-7 h-px w-24
              bg-[#C4A579]
              lg:my-9
            "
          />

          <p
            data-studio-hero-copy
            className="
              max-w-[440px]
              text-sm leading-[1.9]
              text-[#EDE5D9]/80
              sm:text-base
            "
          >
            From the first conversation to the
            final stitch, discover the art of
            creating something exclusively yours.
            An expression of your personality,
            brought to life through thoughtful
            design and exceptional craftsmanship.
          </p>

          <div
            data-studio-hero-copy
            className="
              mt-9 flex flex-wrap
              items-center gap-6
            "
          >
            <Link
              href="/appointment"
              className="
                group relative inline-flex
                min-h-[54px]
                items-center justify-center
                overflow-hidden
                border border-[#C4A579]
                px-7 py-4
                text-[11px] font-medium
                uppercase tracking-[0.13em]
                text-[#C4A579]
                transition-colors duration-500
                hover:text-[#0C2119]
              "
            >
              <span
                className="
                  absolute inset-0
                  origin-left scale-x-0
                  bg-[#C4A579]
                  transition-transform duration-500
                  group-hover:scale-x-100
                "
              />

              <span className="relative">
                Book a Consultation
              </span>
            </Link>

            <a
              href="#bespoke-journey"
              className="
                border-b border-[#C4A579]/50
                pb-1 text-sm
                text-[#EDE5D9]
                transition-colors
                hover:text-[#C4A579]
              "
            >
              Discover the Process
            </a>
          </div>
        </div>

        {/* Atelier photograph */}

        <div
          data-studio-hero-image
          className="
            relative min-h-[460px]
            overflow-hidden
            sm:min-h-[580px]
            lg:min-h-full
          "
        >
          <Image
            data-studio-hero-photo
            src="/images/custom-design/hero/studio-hero.webp"
            alt="VELORA bridal couture atelier"
            fill
            priority
            sizes="
              (max-width: 1023px) 100vw,
              52vw
            "
            className="
              object-cover
              object-[center_40%]
            "
          />

          <div
            className="
              pointer-events-none
              absolute inset-0
              bg-gradient-to-t
              from-black/35
              via-transparent
              to-transparent
            "
          />

          <div
            className="
              absolute bottom-7 left-7
              border-l border-[#C4A579]
              pl-4 text-[#FAF9F7]
              sm:bottom-10 sm:left-10
            "
          >
            <p className="font-display text-3xl">
              The VELORA Atelier
            </p>

            <p
              className="
                mt-1 text-[11px]
                uppercase tracking-[0.16em]
                text-white/80
              "
            >
              An expression of individuality
            </p>
          </div>
        </div>
      </div>

      {/* Service strip */}

      <div
        className="
          grid grid-cols-3
          border-t border-[#C4A579]/25
          bg-[#17382A]
        "
      >
        {[
          "Personal Design",
          "Artisan Craftsmanship",
          "Made to Measure",
        ].map((item, index) => (
          <div
            key={item}
            className={`
              px-3 py-5 text-center
              font-display text-lg
              text-[#EDE5D9]
              sm:py-6 sm:text-2xl
              ${
                index !== 2
                  ? "border-r border-[#C4A579]/25"
                  : ""
              }
            `}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}