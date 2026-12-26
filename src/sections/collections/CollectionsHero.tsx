"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { animateCollectionsHero } from "@/animations/collections.animation";

export default function CollectionsHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    return animateCollectionsHero(root.current);
  }, []);

  return (
    <section
      ref={root}
      className="
        relative overflow-visible
        bg-[#49121F] text-[#EDE5D9]
      "
    >
      <div
        className="
          relative mx-auto
          max-w-[1920px]
          lg:min-h-[580px]
          xl:min-h-[620px]
          2xl:min-h-[660px]
        "
      >
        {/* ========================================
            ETHNIC COUTURE MODEL
        ======================================== */}

        <div
          className="
            pointer-events-none
            absolute bottom-0 left-0
            z-20 hidden
            lg:block
           lg:-top-[12px]
            lg:w-[34%]
            xl:-top-[20px]
            xl:w-[35%]
          "
        >
          <div
            data-collection-hero-model
            className="relative h-full w-full"
          >
            <Image
              src="/images/collections/models/bridal-wear.png"
              alt="VELORA ethnic bridal couture"
              fill
              priority
              sizes="35vw"
              className="
                select-none
                object-contain
                object-bottom
              "
            />
          </div>
        </div>

        {/* ========================================
            WESTERN COUTURE MODEL
        ======================================== */}

        <div
          className="
            pointer-events-none
            absolute bottom-0 right-0
            z-20 hidden
            lg:block
            lg:-top-[12px]
            lg:w-[34%]
            xl:-top-[20px]
            xl:w-[35%]
          "
        >
          <div
            data-collection-hero-model
            className="relative h-full w-full"
          >
            <Image
              src="/images/collections/models/wedding-gowns.png"
              alt="VELORA Western wedding couture"
              fill
              priority
              sizes="35vw"
              className="
                select-none
                object-contain
                object-bottom
              "
            />
          </div>
        </div>

        {/* ========================================
            CENTERED EDITORIAL CONTENT
        ======================================== */}

        <div
          className="
            relative z-30
            mx-auto flex
            flex-col items-center
            justify-center
            px-6 pb-10 pt-16
            text-center
            sm:pt-20
            lg:min-h-[580px]
            lg:w-[38%]
            lg:px-0 lg:py-16
            xl:min-h-[620px]
            2xl:min-h-[660px]
          "
        >
          {/* Decorative ornament */}

          <div
            data-collection-hero-copy
            className="
              mb-7 flex w-32
              items-center gap-3
            "
          >
            <span className="h-px flex-1 bg-[#C4A579]/70" />

            <svg
              viewBox="0 0 40 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              className="h-8 w-10 text-[#C4A579]"
              aria-hidden="true"
            >
              <path d="M20 27C8 23 4 15 5 8C14 8 19 16 20 27Z" />
              <path d="M20 27C32 23 36 15 35 8C26 8 21 16 20 27Z" />
              <path d="M20 24C11 15 14 6 20 2C26 6 29 15 20 24Z" />
              <path d="M8 30Q20 24 32 30" />
            </svg>

            <span className="h-px flex-1 bg-[#C4A579]/70" />
          </div>

          {/* Main heading */}

          <h1
            className="
              font-display
              text-[clamp(3.5rem,5vw,6rem)]
              font-normal
              leading-[0.96]
              tracking-[-0.035em]
            "
          >
            {["For Every", "Beautiful", "Occasion"].map(
              (line) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-2"
                >
                  <span
                    data-collection-hero-line
                    className="block"
                  >
                    {line}
                  </span>
                </span>
              )
            )}
          </h1>

          <div
            data-collection-hero-rule
            className="
              my-6 h-px w-20
              bg-[#C4A579]
            "
          />

          <p
            data-collection-hero-copy
            className="
              max-w-[350px]
              text-sm leading-[1.9]
              text-[#EDE5D9]/80
              xl:text-[15px]
            "
          >
            From timeless bridal traditions to
            contemporary couture, discover silhouettes
            that celebrate your individuality and
            every occasion worth remembering.
          </p>

          {/* Explore collections */}

          <div
            data-collection-hero-copy
            className="mt-8"
          >
            <Link
              href="#collection-gallery"
              className="
                group relative inline-flex
                min-h-[52px]
                items-center justify-center
                overflow-hidden
                border border-[#C4A579]
                px-8 py-4
                text-[11px] font-medium
                uppercase tracking-[0.15em]
                text-[#C4A579]
                transition-colors duration-500
                hover:text-[#49121F]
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
                Explore Collections
              </span>
            </Link>
          </div>
        </div>

        {/* ========================================
            MOBILE AND TABLET MODELS
        ======================================== */}

        <div
          className="
            relative grid grid-cols-2
            items-end
            lg:hidden
          "
        >
          <div
            data-collection-hero-model
            className="
              relative h-[300px]
              sm:h-[440px]
            "
          >
            <Image
              src="/images/collections/models/bridal-wear.png"
              alt="Ethnic bridal couture"
              fill
              sizes="50vw"
              className="
                object-contain object-bottom
              "
            />
          </div>

          <div
            data-collection-hero-model
            className="
              relative h-[300px]
              sm:h-[440px]
            "
          >
            <Image
              src="/images/collections/models/wedding-gowns.png"
              alt="Western wedding couture"
              fill
              sizes="50vw"
              className="
                object-contain object-bottom
              "
            />
          </div>
        </div>
      </div>

      {/* ========================================
          COLLECTION NAVIGATION STRIP
      ======================================== */}

      <div
        className="
          relative z-30
          grid grid-cols-2
          border-t border-[#C4A579]/30
          bg-[#300C15]
        "
      >
        <Link
          href="/collections/bridal-wear"
          className="
            group flex flex-col
            items-center justify-center
            gap-2 border-r
            border-[#C4A579]/30
            px-4 py-5
            transition-colors duration-300
            hover:bg-[#49121F]
          "
        >
          <span
            className="
              font-display text-2xl
              text-[#EDE5D9]
              sm:text-3xl
            "
          >
            Ethnic Couture
          </span>

          <span
            className="
              text-[9px] uppercase
              tracking-[0.16em]
              text-[#C4A579]
              sm:text-[10px]
            "
          >
            Explore Bridal Wear
          </span>
        </Link>

        <Link
          href="/collections/wedding-gowns"
          className="
            group flex flex-col
            items-center justify-center
            gap-2 px-4 py-5
            transition-colors duration-300
            hover:bg-[#49121F]
          "
        >
          <span
            className="
              font-display text-2xl
              text-[#EDE5D9]
              sm:text-3xl
            "
          >
            Western Couture
          </span>

          <span
            className="
              text-[9px] uppercase
              tracking-[0.16em]
              text-[#C4A579]
              sm:text-[10px]
            "
          >
            Explore Wedding Gowns
          </span>
        </Link>
      </div>
    </section>
  );
}