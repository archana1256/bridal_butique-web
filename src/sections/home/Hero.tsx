"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { animateHero } from "@/animations/hero.animation";
import { HERO_ASSETS } from "@/lib/constants";

gsap.registerPlugin(useGSAP);

const models = {
  center: HERO_ASSETS.model,
  left: "/images/hero/ethnic-model-left.png",
  right: "/images/hero/ethnic-model-right.png",
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = root.current;

      if (!element) return;

      animateHero(element);

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const layers = Array.from(
            element.querySelectorAll<HTMLElement>(
              "[data-parallax]"
            )
          );

          const controllers = layers.map((layer) => ({
            depth: Number(layer.dataset.parallax || 1),

            moveX: gsap.quickTo(layer, "x", {
              duration: 0.9,
              ease: "power3.out",
            }),

            moveY: gsap.quickTo(layer, "y", {
              duration: 0.9,
              ease: "power3.out",
            }),
          }));

          const handleMove = (event: PointerEvent) => {
            const rect = element.getBoundingClientRect();

            const x =
              (event.clientX - rect.left) / rect.width - 0.5;

            const y =
              (event.clientY - rect.top) / rect.height - 0.5;

            controllers.forEach(
              ({ depth, moveX, moveY }) => {
                moveX(x * depth);
                moveY(y * depth * 0.5);
              }
            );
          };

          const handleLeave = () => {
            controllers.forEach(({ moveX, moveY }) => {
              moveX(0);
              moveY(0);
            });
          };

          element.addEventListener(
            "pointermove",
            handleMove
          );

          element.addEventListener(
            "pointerleave",
            handleLeave
          );

          return () => {
            element.removeEventListener(
              "pointermove",
              handleMove
            );

            element.removeEventListener(
              "pointerleave",
              handleLeave
            );
          };
        }
      );

      return () => media.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="
        relative isolate bg-emerald
        min-h-[780px]
        sm:min-h-[850px]
        md:min-h-[640px]
        lg:min-h-[600px]
        xl:min-h-[660px]
        2xl:min-h-[720px]
      "
    >
      {/* Landscape background */}

      <div className="absolute inset-0 overflow-hidden">
        <div
          data-hero-background
          className="absolute inset-0"
        >
          <Image
            src={HERO_ASSETS.background}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Background overlays */}

        <div
          className="
            absolute inset-0
            bg-gradient-to-b
            from-emerald/90
            via-emerald/30
            to-transparent
            md:bg-gradient-to-r
            md:from-emerald/95
            md:via-emerald/35
            md:to-transparent
          "
        />

        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-onyx/25
            to-transparent
          "
        />
      </div>

      {/* Botanical decoration */}

      <div
        data-hero-floral
        className="
          pointer-events-none absolute
          bottom-0 left-0 z-10
          hidden
          h-[240px] w-[100px]
          opacity-70
          lg:block
          xl:h-[300px] xl:w-[130px]
        "
      >
        <Image
          src={HERO_ASSETS.floral}
          alt=""
          fill
          sizes="130px"
          className="object-contain object-left-bottom"
        />
      </div>

      {/* Three-model composition */}

      <div
        className="
          pointer-events-none
          absolute bottom-0 right-0 z-20
          h-[49%] w-full
          sm:h-[52%]
          md:-top-5 md:bottom-0
          md:h-auto md:w-[59%]
          lg:-top-8 lg:w-[61%]
          xl:w-[64%]
        "
      >
        {/* Left supporting model */}

        <div
          className="
            absolute bottom-0 left-0 z-10
            h-[84%] w-[51%]
            md:left-0
            lg:h-[87%]
          "
        >
          <div
            data-hero-model
            data-model-position="left"
            className="absolute inset-0"
          >
            <div
              data-parallax="10"
              className="absolute inset-0"
            >
              <Image
                src={models.left}
                alt="Bridal couture from the VELORA collection"
                fill
                priority
                sizes="(max-width: 767px) 51vw, 32vw"
                className="
                  object-contain
                  object-bottom
                  brightness-[0.88]
                "
              />
            </div>
          </div>
        </div>

        {/* Right supporting model */}

        <div
          className="
            absolute bottom-0 right-0 z-10
            h-[84%] w-[51%]
            lg:h-[87%]
          "
        >
          <div
            data-hero-model
            data-model-position="right"
            className="absolute inset-0"
          >
            <div
              data-parallax="12"
              className="absolute inset-0"
            >
              <Image
                src={models.right}
                alt="Embroidered occasion wear from VELORA"
                fill
                priority
                sizes="(max-width: 767px) 51vw, 32vw"
                className="
                  object-contain
                  object-bottom
                  brightness-[0.90]
                "
              />
            </div>
          </div>
        </div>

        {/* Central foreground model */}

        <div
          className="
            absolute bottom-0 left-1/2 z-20
            h-full w-[61%]
            -translate-x-1/2
            md:w-[62%]
          "
        >
          <div
            data-hero-model
            data-model-position="center"
            className="absolute inset-0"
          >
            <div
              data-parallax="20"
              className="absolute inset-0"
            >
              <Image
                src={models.center}
                alt="VELORA signature bridal couture"
                fill
                priority
                sizes="(max-width: 767px) 61vw, 40vw"
                className="
                  object-contain
                  object-bottom
                "
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hero text content */}

      <div
        className="
          relative z-30
          mx-auto flex
          max-w-[1800px]
          min-h-[780px]
          items-start
          px-7 pt-12
          sm:min-h-[850px]
          md:min-h-[640px]
          md:items-center
          md:px-10 md:pt-0
          lg:min-h-[600px]
          lg:px-[7%]
          xl:min-h-[660px]
          2xl:min-h-[720px]
        "
      >
        <div
          className="
            w-full max-w-[580px]
            md:w-[43%]
            lg:w-[42%]
          "
        >
          <div
            data-hero-content
            className="
              mb-5 text-[10px]
              font-medium uppercase
              tracking-[0.3em]
              text-gold
            "
          >
            Bridal &amp; Boutique Studio
          </div>

          <h1
            className="
              font-display
              text-[clamp(42px,5vw,88px)]
              font-medium
              leading-[1.02]
              tracking-[-0.035em]
              text-ivory
            "
          >
            {[
              "Where Wedding",
              "Dreams Take",
              "Form",
            ].map((line) => (
              <span
                key={line}
                className="block overflow-hidden pb-1"
              >
                <span
                  data-hero-line
                  className="block"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            data-hero-content
            className="
              mt-5 max-w-[390px]
              text-sm font-light
              leading-relaxed
              text-ivory/85
              lg:text-base
            "
          >
            Bridal couture, occasion wear and bespoke
            designs crafted for your most cherished
            celebrations.
          </p>

          <div
            data-hero-content
            className="mt-7"
          >
            <Link
              href="/collections"
              className="
                group relative inline-flex
                min-h-[49px]
                items-center justify-center
                overflow-hidden
                border border-gold
                px-8 py-4
                text-[10px] font-medium
                uppercase tracking-[0.19em]
                text-gold
                transition-colors duration-500
                hover:text-emerald
              "
            >
              <span
                className="
                  absolute inset-0
                  origin-left scale-x-0
                  bg-gold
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
      </div>

      {/* Campaign caption */}

      <div
        className="
          absolute bottom-5 right-6 z-30
          hidden items-center gap-3
          text-[10px] uppercase
          tracking-[0.22em]
          text-ivory
          md:flex
        "
      >
        <span className="h-px w-8 bg-gold" />

        The Bridal Edit
      </div>
    </section>
  );
}