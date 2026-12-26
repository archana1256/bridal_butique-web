"use client";

import { useState } from "react";
import type { PointerEvent } from "react";
import Image from "next/image";

interface FabricMagnifierProps {
  src: string;
  alt: string;
  className?: string;
}

export default function FabricMagnifier({
  src,
  alt,
  className = "",
}: FabricMagnifierProps) {
  const [active, setActive] = useState(false);

  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  function handleMove(
    event: PointerEvent<HTMLButtonElement>
  ) {
    if (event.pointerType !== "mouse") return;

    const bounds =
      event.currentTarget.getBoundingClientRect();

    setPosition({
      x: Math.max(
        0,
        Math.min(
          100,
          ((event.clientX - bounds.left) /
            bounds.width) *
            100
        )
      ),
      y: Math.max(
        0,
        Math.min(
          100,
          ((event.clientY - bounds.top) /
            bounds.height) *
            100
        )
      ),
    });
  }

  return (
    <button
      type="button"
      aria-label={`Magnify ${alt}`}
      aria-pressed={active}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setActive(true);
        }
      }}
      onPointerMove={handleMove}
      onPointerLeave={() => setActive(false)}
      onClick={(event) => {
        if (
          event.detail === 0 ||
          !window.matchMedia("(hover: hover)").matches
        ) {
          setActive((previous) => !previous);
        }
      }}
      onBlur={() => setActive(false)}
      className={`
        group relative block w-full
        overflow-hidden text-left
        ${active ? "cursor-zoom-out" : "cursor-zoom-in"}
        ${className}
      `}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1023px) 100vw, 55vw"
        draggable={false}
        className="
          select-none object-cover
          transition-transform duration-300
          motion-reduce:transition-none
        "
        style={{
          transform: active
            ? "scale(2.5)"
            : "scale(1)",
          transformOrigin:
            `${position.x}% ${position.y}%`,
        }}
      />

      <div
        className="
          pointer-events-none
          absolute inset-0
          border border-[#C4A579]/30
        "
      />

      <span
        className="
          pointer-events-none
          absolute bottom-4 right-4
          flex items-center gap-2
          bg-[#0C2119]/90
          px-4 py-3
          text-[10px] uppercase
          tracking-widest text-white
        "
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="6" />
          <path d="M14.5 14.5L21 21M7 10H13" />

          {!active && (
            <path d="M10 7V13" />
          )}
        </svg>

        {active
          ? "Magnified View"
          : "Explore Texture"}
      </span>
    </button>
  );
}