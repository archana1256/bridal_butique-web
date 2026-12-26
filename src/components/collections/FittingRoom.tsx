"use client";

import { useState } from "react";
import Image from "next/image";
import type { Outfit } from "@/types/collection";

interface FittingRoomProps {
  outfit: Outfit;
}

export default function FittingRoom({
  outfit,
}: FittingRoomProps) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const [position, setPosition] = useState({
    x: 50,
    y: 50,
  });

  const selectedImage =
    outfit.images[active] ?? outfit.images[0];

  return (
    <div className="min-w-0">
      {/* Main photograph */}

      <div
        onPointerMove={(event) => {
          if (!zoomed) return;

          const rect =
            event.currentTarget.getBoundingClientRect();

          setPosition({
            x:
              ((event.clientX - rect.left) /
                rect.width) *
              100,
            y:
              ((event.clientY - rect.top) /
                rect.height) *
              100,
          });
        }}
        className="
          relative aspect-[3/4]
          overflow-hidden bg-emerald
        "
      >
        <Image
          src={selectedImage.src}
          alt={selectedImage.alt}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          style={{
            transform: zoomed
              ? "scale(2.2)"
              : "scale(1)",
            transformOrigin: `${position.x}% ${position.y}%`,
          }}
          className="
            object-cover
            transition-transform duration-300
          "
        />

        <button
          type="button"
          aria-pressed={zoomed}
          onClick={() => {
            setPosition({ x: 50, y: 50 });
            setZoomed((value) => !value);
          }}
          className="
            absolute bottom-5 right-5
            flex cursor-pointer items-center
            gap-3 bg-porcelain px-5 py-3
            text-xs font-medium text-burgundy
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="6" />
            <path d="M15 15L21 21" />
            <path d="M7 10H13" />

            {!zoomed && <path d="M10 7V13" />}
          </svg>

          {zoomed ? "Reset View" : "Examine Details"}
        </button>
      </div>

      {/* Available views */}

      <div className="mt-5 flex gap-4">
        {outfit.images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              setZoomed(false);
              setPosition({ x: 50, y: 50 });
            }}
            className="
              w-[85px] shrink-0
              cursor-pointer text-center
              sm:w-[105px]
            "
          >
            <div
              className={`
                relative aspect-[3/4]
                overflow-hidden border p-1
                ${
                  active === index
                    ? "border-burgundy"
                    : "border-gold/30"
                }
              `}
            >
              <div className="relative h-full w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="110px"
                  className="object-cover"
                />
              </div>
            </div>

            <span
              className="
                mt-2 block text-xs
                text-burgundy
              "
            >
              {image.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}