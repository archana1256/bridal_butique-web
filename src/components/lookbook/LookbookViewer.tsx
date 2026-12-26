"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import type { LookbookEntry } from "@/data/lookbook";

interface LookbookViewerProps {
  entries: LookbookEntry[];
  activeIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function LookbookViewer({
  entries,
  activeIndex,
  onClose,
  onPrevious,
  onNext,
}: LookbookViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  const entry = entries[activeIndex];

  useEffect(() => {
    const element = dialog.current;

    if (!element) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    element.showModal();

    return () => {
      element.close();

      document.body.style.overflow =
        previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onPrevious, onNext]);

  if (!entry) return null;

  return (
    <dialog
      ref={dialog}
      aria-label="VELORA lookbook image viewer"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="
        fixed inset-0
        m-0 h-dvh w-screen
        max-h-none max-w-none
        overflow-y-auto
        border-0
        bg-onyx text-ivory
        backdrop:bg-black/90
      "
    >
      <div
        className="
          relative mx-auto
          flex min-h-full
          max-w-[1800px]
          flex-col
          px-5 pb-8 pt-20
          lg:flex-row
          lg:items-center
          lg:gap-14
          lg:px-[8%]
          lg:py-16
        "
      >
        {/* Brand label */}

        <div
          className="
            absolute left-6 top-6
            font-display
            text-2xl tracking-[0.2em]
            text-gold
            lg:left-12 lg:top-8
          "
        >
          VELORA
        </div>

        {/* Close */}

        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close image viewer"
          className="
            absolute right-6 top-5
            z-20 flex h-11 w-11
            items-center justify-center
            border border-gold/40
            text-ivory
            transition-colors
            hover:bg-gold hover:text-onyx
            lg:right-12 lg:top-8
          "
        >
          <X size={22} strokeWidth={1.4} />
        </button>

        {/* Main photograph */}

        <div
          className="
            relative
            h-[52dvh] w-full
            lg:h-[78dvh] lg:w-[66%]
          "
        >
          <Image
            key={entry.id}
            src={entry.image}
            alt={entry.title}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 65vw"
            className="object-contain"
          />
        </div>

        {/* Editorial information */}

        <div
          className="
            mt-8 w-full
            lg:mt-0 lg:w-[34%]
          "
        >
          <p
            className="
              text-[11px]
              uppercase
              tracking-[0.2em]
              text-gold
            "
          >
            {entry.category}
          </p>

          <h2
            className="
              mt-4 font-display
              text-[44px]
              font-medium
              leading-[1.05]
              lg:text-[60px]
              xl:text-[72px]
            "
          >
            {entry.title}
          </h2>

          <div className="my-6 h-px w-16 bg-gold" />

          <p
            className="
              max-w-[350px]
              text-sm leading-relaxed
              text-ivory/70
              lg:text-base
            "
          >
            {entry.description}
          </p>

          {/* Gallery navigation */}

          <div className="mt-8 flex items-center gap-5">
            <button
              type="button"
              onClick={onPrevious}
              aria-label="Previous photograph"
              className="
                flex h-12 w-12
                items-center justify-center
                border border-gold/50
                text-gold
                transition-colors
                hover:bg-gold hover:text-onyx
              "
            >
              <ChevronLeft
                size={22}
                strokeWidth={1.3}
              />
            </button>

            <span
              aria-live="polite"
              className="
                text-sm tabular-nums
                tracking-widest text-gold
              "
            >
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(entries.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next photograph"
              className="
                flex h-12 w-12
                items-center justify-center
                border border-gold/50
                text-gold
                transition-colors
                hover:bg-gold hover:text-onyx
              "
            >
              <ChevronRight
                size={22}
                strokeWidth={1.3}
              />
            </button>
          </div>

          {/* Thumbnail navigation */}

          <div
            className="
              mt-8 flex flex-wrap gap-2
            "
          >
            {entries.map((item, index) => (
              <span
                key={item.id}
                className={`
                  relative h-14 w-10
                  overflow-hidden
                  border
                  ${
                    index === activeIndex
                      ? "border-gold opacity-100"
                      : "border-transparent opacity-40"
                  }
                `}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}