"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  studioOverview,
  studioServices,
} from "@/data/studio";

import {
  animateStudioImage,
} from "@/animations/studio.animation";

gsap.registerPlugin(useGSAP);

interface StudioImageProps {
  activeIndex: number;
}

const photographs = [
  {
    image: studioOverview.image,
    title: studioOverview.title,
    subtitle: studioOverview.subtitle,
    position: studioOverview.position,
  },

  ...studioServices.map((service) => ({
    image: service.image,
    title: service.title,
    subtitle: service.subtitle,
    position: service.position,
  })),
];

export default function StudioImage({
  activeIndex,
}: StudioImageProps) {
  const root = useRef<HTMLDivElement>(null);

  const previousIndex = useRef(0);

  const currentIndex = activeIndex + 1;

  const current = photographs[currentIndex];

  useGSAP(
    () => {
      const element = root.current;

      if (!element) return;

      const layers = Array.from(
        element.querySelectorAll<HTMLElement>(
          "[data-studio-layer]"
        )
      );

      const incoming = layers[currentIndex];

      const outgoing =
        layers[previousIndex.current];

      if (!incoming) return;

      gsap.killTweensOf(layers);

      gsap.set(layers, {
        visibility: "hidden",
        zIndex: 0,
        clipPath: "inset(0 0 0 0)",
      });

      if (outgoing && outgoing !== incoming) {
        gsap.set(outgoing, {
          visibility: "visible",
          zIndex: 1,
        });
      }

      gsap.set(incoming, {
        visibility: "visible",
        zIndex: 2,
      });

      if (currentIndex !== previousIndex.current) {
        const timeline =
          animateStudioImage(incoming);

        if (timeline) {
          timeline.eventCallback(
            "onComplete",
            () => {
              if (
                outgoing &&
                outgoing !== incoming
              ) {
                gsap.set(outgoing, {
                  visibility: "hidden",
                });
              }
            }
          );
        }
      }

      previousIndex.current = currentIndex;
    },
    {
      scope: root,
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={root}
      className="
        relative
        h-[440px] w-full
        overflow-hidden
        bg-burgundy-dark
        sm:h-[520px]
        lg:h-full
        lg:min-h-[620px]
        xl:min-h-[660px]
      "
    >
      {/* Photograph layers */}

      {photographs.map((item, index) => (
        <div
          key={item.image}
          data-studio-layer
          aria-hidden={index !== currentIndex}
          className={`
            absolute inset-0
            overflow-hidden
            ${
              index === 0
                ? "visible"
                : "invisible"
            }
          `}
        >
          <div
            data-studio-photograph
            className="absolute inset-0"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              loading="eager"
              sizes="
                (max-width: 1023px) 100vw,
                50vw
              "
              style={{
                objectPosition: item.position,
              }}
              className="object-cover"
            />
          </div>
        </div>
      ))}

      {/* Bottom readability gradient */}

      <div
        className="
          pointer-events-none
          absolute inset-0 z-10
          bg-linear-to-t
          from-black/75
          via-transparent
          to-transparent
        "
      />

      {/* Fine decorative frame */}

      <div
        className="
          pointer-events-none
          absolute inset-4 z-20
          border border-gold/60
          sm:inset-6
        "
      />

      {/* Editorial caption */}

      <div
        className="
          absolute bottom-9 left-9
          right-9 z-30
          sm:bottom-12 sm:left-12
          sm:right-12
        "
      >
        <div className="mb-4 h-px w-14 bg-gold" />

        <h3
          className="
            font-display
            text-[36px]
            font-medium
            leading-none
            text-ivory
            sm:text-[44px]
            xl:text-[52px]
          "
        >
          {current.title}
        </h3>

        <p
          className="
            mt-3 text-sm
            leading-relaxed
            text-ivory/85
          "
        >
          {current.subtitle}
        </p>
      </div>

      {/* Studio brand mark */}

      <div
        className="
          pointer-events-none
          absolute right-9 top-9
          z-30
          font-display
          text-lg
          tracking-[0.22em]
          text-white
          sm:right-12 sm:top-12
        "
      >
        VELORA
      </div>
    </div>
  );
}