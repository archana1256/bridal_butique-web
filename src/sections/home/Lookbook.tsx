"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { lookbook } from "@/data/lookbook";
import LookbookImage from "@/components/lookbook/LookbookImage";
import LookbookViewer from "@/components/lookbook/LookbookViewer";
import { animateLookbook } from "@/animations/lookbook.animation";

gsap.registerPlugin(useGSAP);

export default function Lookbook() {
  const root = useRef<HTMLElement>(null);

  const gallery = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const [progress, setProgress] = useState(0);

  const [visibleRatio, setVisibleRatio] =
    useState(0.35);

  const [canPrevious, setCanPrevious] =
    useState(false);

  const [canNext, setCanNext] =
    useState(true);

  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  const updateProgress = useCallback(() => {
    const element = gallery.current;

    if (!element) return;

    const maxScroll =
      element.scrollWidth - element.clientWidth;

    const current = Math.max(
      0,
      Math.min(element.scrollLeft, maxScroll)
    );

    setProgress(
      maxScroll > 0
        ? current / maxScroll
        : 0
    );

    setVisibleRatio(
      Math.min(
        1,
        element.clientWidth /
          Math.max(element.scrollWidth, 1)
      )
    );

    setCanPrevious(current > 5);

    setCanNext(
      maxScroll > 5 &&
        current < maxScroll - 5
    );
  }, []);

  useEffect(() => {
    const element = gallery.current;

    if (!element) return;

    const observer = new ResizeObserver(
      updateProgress
    );

    observer.observe(element);

    updateProgress();

    return () => observer.disconnect();
  }, [updateProgress]);

  useGSAP(
    () => {
      if (!root.current || !gallery.current) {
        return;
      }

      return animateLookbook(
        root.current,
        gallery.current
      );
    },
    { scope: root }
  );

  const scrollGallery = (
    direction: "previous" | "next"
  ) => {
    const element = gallery.current;

    if (!element) return;

    const distance =
      element.clientWidth * 0.65;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollBy({
      left:
        direction === "next"
          ? distance
          : -distance,

      behavior: reducedMotion
        ? "instant"
        : "smooth",
    });
  };

  const previousImage = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return (
        (current - 1 + lookbook.length) %
        lookbook.length
      );
    });
  }, []);

  const nextImage = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;

      return (current + 1) % lookbook.length;
    });
  }, []);

  const closeViewer = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const stopDragging = () => {
    drag.current.active = false;

    if (gallery.current) {
      gallery.current.style.cursor = "";

      gallery.current.style.scrollSnapType = "";
    }
  };

  return (
    <>
      <section
        ref={root}
        id="lookbook"
        className="
        relative overflow-hidden
        bg-burgundy
        py-14
        text-ivory
        lg:py-16
        xl:py-20
      "
      >
        {/* Section heading */}

        <div
          className="
            mx-auto flex
            max-w-[1800px]
            flex-col
            gap-7
            px-6
            sm:px-10
            lg:flex-row
            lg:items-end
            lg:justify-between
            lg:px-[6%]
          "
        >
          <div className="max-w-[720px]">
            <h2
              className="
                font-display
                text-[48px]
                font-medium
                leading-none
                tracking-[-0.025em]
                sm:text-[60px]
                lg:text-[72px]
                xl:text-[82px]
              "
            >
              The VELORA Lookbook
            </h2>

            <p
              className="
                mt-5
                max-w-[490px]
                text-sm
                leading-relaxed
                text-ivory/70
                lg:text-base
              "
            >
              An expression of elegance,
              individuality and craftsmanship.
              Discover the details that make
              every ensemble extraordinary.
            </p>
          </div>

          <Link
            href="/lookbook"
            className="
              group relative
              inline-flex w-fit
              shrink-0
              items-center justify-center
              overflow-hidden
              border border-gold
              px-8 py-4
              text-[11px]
              font-medium uppercase
              tracking-[0.16em]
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
                transition-transform
                duration-500
                group-hover:scale-x-100
              "
            />

            <span className="relative">
              Explore Lookbook
            </span>
          </Link>
        </div>

        {/* Editorial gallery */}

        <div
          ref={gallery}
          data-lenis-prevent-horizontal
          onScroll={updateProgress}
          onPointerDown={(event) => {
            const element = gallery.current;

            if (
              !element ||
              event.pointerType !== "mouse" ||
              event.button !== 0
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

            if (
              !element ||
              !drag.current.active
            ) {
              return;
            }

            const distance =
              event.clientX -
              drag.current.startX;

            if (Math.abs(distance) > 6) {
              drag.current.moved = true;

              if (
                !element.hasPointerCapture(
                  event.pointerId
                )
              ) {
                element.setPointerCapture(
                  event.pointerId
                );
              }

              element.style.cursor = "grabbing";

              element.style.scrollSnapType =
                "none";

              element.scrollLeft =
                drag.current.scrollLeft -
                distance;
            }
          }}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          onLostPointerCapture={stopDragging}
          onPointerLeave={() => {
            if (!drag.current.moved) {
              stopDragging();
            }
          }}
          onDragStart={(event) => {
            event.preventDefault();
          }}
          onClickCapture={(event) => {
            if (
              drag.current.moved &&
              event.detail > 0
            ) {
              event.preventDefault();

              event.stopPropagation();

              drag.current.moved = false;
            }
          }}
          className="
  mt-10 flex
  snap-x snap-mandatory
  select-none
  items-start
  gap-6
  overflow-x-auto
  px-6 py-3 pb-6
  scroll-px-6
  [scrollbar-width:none]
  [&::-webkit-scrollbar]:hidden
  sm:gap-7 sm:px-10
  sm:scroll-px-10
  lg:mt-12 lg:gap-9
  lg:px-[6%]
  lg:scroll-px-[6%]
  xl:gap-10
"
        >
          {lookbook.map((entry, index) => (
            <LookbookImage
              key={entry.id}
              entry={entry}
              onOpen={() => {
                setActiveIndex(index);
              }}
            />
          ))}
        </div>

        {/* Gallery controls */}

        <div
          className="
            mx-auto mt-8
            flex max-w-[1800px]
            items-center gap-6
            px-6
            sm:px-10
            lg:mt-10
            lg:px-[6%]
          "
        >
          {/* Progress indicator */}

          <div className="flex-1">
            <div
              role="progressbar"
              aria-label="Lookbook gallery position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={
                Math.round(progress * 100)
              }
              className="
                relative h-px w-full
                bg-gold/25
              "
            >
              <div
                className="
                  absolute top-0
                  h-[2px]
                  bg-gold
                "
                style={{
                  width: `${visibleRatio * 100}%`,

                  left: `${
                    progress *
                    (1 - visibleRatio) *
                    100
                  }%`,
                }}
              />
            </div>

            <p
              className="
                mt-3 text-[10px]
                uppercase
                tracking-[0.15em]
                text-gold/75
              "
            >
              <span className="hidden lg:inline">
                Drag to explore
              </span>

              <span className="lg:hidden">
                Swipe to explore
              </span>
            </p>
          </div>

          {/* Previous and next */}

          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              disabled={!canPrevious}
              onClick={() =>
                scrollGallery("previous")
              }
              aria-label="Previous looks"
              className="
                flex h-11 w-11
                items-center justify-center
                border border-gold/60
                text-gold
                transition-colors duration-300
                hover:bg-gold
                hover:text-emerald
                disabled:cursor-not-allowed
                disabled:opacity-30
                disabled:hover:bg-transparent
                disabled:hover:text-gold
              "
            >
              <ChevronLeft
                size={21}
                strokeWidth={1.3}
              />
            </button>

            <button
              type="button"
              disabled={!canNext}
              onClick={() =>
                scrollGallery("next")
              }
              aria-label="Next looks"
              className="
                flex h-11 w-11
                items-center justify-center
                border border-gold/60
                text-gold
                transition-colors duration-300
                hover:bg-gold
                hover:text-emerald
                disabled:cursor-not-allowed
                disabled:opacity-30
                disabled:hover:bg-transparent
                disabled:hover:text-gold
              "
            >
              <ChevronRight
                size={21}
                strokeWidth={1.3}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Fullscreen image viewer */}

      {activeIndex !== null && (
        <LookbookViewer
          entries={lookbook}
          activeIndex={activeIndex}
          onClose={closeViewer}
          onPrevious={previousImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}