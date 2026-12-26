"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

import { animateCorridor } from "@/animations/corridor.animation";
import { corridorStages } from "@/data/corridor";

const FashionCorridor = dynamic(
  () =>
    import(
      "@/components/three/corridor/FashionCorridor"
    ),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-emerald text-gold">
        Preparing the VELORA Atelier
      </div>
    ),
  }
);

export default function CustomDesignStudio() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);

  const [activeStage, setActiveStage] =
    useState(0);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [ready, setReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => {
      setReducedMotion(media.matches);
    };

    update();
    setReady(true);

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (
      !ready ||
      reducedMotion ||
      !root.current
    ) {
      return;
    }

    return animateCorridor(
      root.current,
      (value) => {
        progress.current = value;

        setActiveStage(
          Math.min(4, Math.floor(value * 5))
        );
      }
    );
  }, [ready, reducedMotion]);

  const stage =
    corridorStages[Math.min(activeStage, 3)];

  return (
    <section
      ref={root}
      id="custom-design-studio"
      className={`
        relative bg-emerald text-ivory
        ${
          reducedMotion
            ? ""
            : "h-[450svh]"
        }
      `}
    >
      <div
        className={`
          ${
            reducedMotion
              ? "relative min-h-[650px]"
              : "sticky top-0 h-svh"
          }
          overflow-hidden
        `}
      >
        {/* Three-dimensional corridor */}

        {ready && !reducedMotion ? (
          <FashionCorridor progress={progress} />
        ) : (
          <Image
            src="/images/studio/studio-worktable.webp"
            alt="VELORA design studio"
            fill
            className="object-cover"
          />
        )}

        {/* Editorial overlays */}

        <div
          className="
            pointer-events-none
            absolute inset-0
            bg-linear-to-b
            from-black/65
            via-transparent
            to-black/85
          "
        />

        {/* Main title */}

        <div
          className="
            pointer-events-none
            absolute inset-x-0 top-0
            z-10 px-6 pt-10
            text-center
            lg:pt-14
          "
        >
          <h2
            className="
              font-display
              text-[42px]
              leading-none
              text-ivory
              sm:text-[60px]
              lg:text-[76px]
            "
          >
            Inside the VELORA Atelier
          </h2>

          <div
            className="
              mx-auto mt-5
              h-px w-24 bg-gold
            "
          />
        </div>

        {/* Dynamic studio information */}

        <div
          className="
            absolute inset-x-0 bottom-0
            z-20
            px-6 pb-12
            text-center
            lg:pb-16
          "
        >
          {activeStage < 4 && !reducedMotion ? (
            <>
              <h3
                className="
                  font-display
                  text-[38px]
                  leading-tight
                  text-ivory
                  sm:text-[48px]
                  lg:text-[58px]
                "
              >
                {stage.title}
              </h3>

              <p
                className="
                  mx-auto mt-3
                  max-w-[520px]
                  text-sm leading-relaxed
                  text-ivory/85
                  lg:text-base
                "
              >
                {stage.description}
              </p>

              <p
                className="
                  mt-7
                  text-[10px]
                  uppercase
                  tracking-[0.22em]
                  text-gold
                "
              >
                Scroll to explore the atelier
              </p>

              <div
                className="
                  mx-auto mt-4
                  h-9 w-px bg-gold/70
                "
              />
            </>
          ) : (
            <>
              <h3
                className="
                  font-display
                  text-[44px]
                  leading-tight
                  lg:text-[68px]
                "
              >
                Your Couture Journey Begins Here
              </h3>

              <p
                className="
                  mx-auto mt-4
                  max-w-[500px]
                  text-sm
                  leading-relaxed
                  text-ivory/85
                "
              >
                Discover a personalized design
                experience shaped around your vision.
              </p>

              <Link
                href="/appointment"
                className="
                  mt-7 inline-flex
                  border border-gold
                  bg-burgundy
                  px-8 py-4
                  text-xs uppercase
                  tracking-[0.16em]
                  text-gold
                  transition-colors
                  hover:bg-gold
                  hover:text-burgundy
                "
              >
                Book a Consultation
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}