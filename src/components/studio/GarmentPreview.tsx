"use client";

import { useId } from "react";

import type {
  CoutureDesign,
  GarmentProps,
} from "@/types/couture";

import {
  garmentOptions,
  coutureColors,
} from "@/data/couture-options";

import { fabricOptions } from "@/data/fabrics";

import GarmentPatterns from "./garments/GarmentPatterns";
import Lehenga from "./garments/Lehenga";
import Saree from "./garments/Saree";
import Gown from "./garments/Gown";
import Anarkali from "./garments/Anarkali";

interface GarmentPreviewProps {
  design: CoutureDesign;
}

export default function GarmentPreview({
  design,
}: GarmentPreviewProps) {
  const id = useId().replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );

  const patternId = `embroidery-${id}`;
  const gradientId = `fabric-${id}`;

  const props: GarmentProps = {
    design,
    patternId,
    gradientId,
  };

  const garmentName =
    garmentOptions.find(
      (item) => item.id === design.garment
    )?.name ?? "Couture";

  const colorName =
    coutureColors.find(
      (item) => item.hex === design.color
    )?.name ?? "Custom Colour";

  const fabricName =
    fabricOptions.find(
      (item) => item.id === design.fabric
    )?.name ?? "Custom Fabric";

  return (
    <div
      className="
        relative flex min-h-[520px]
        flex-col overflow-hidden
        border border-[#C4A579]/30
        bg-[#F3F3F0]
        sm:min-h-[650px]
        lg:min-h-[740px]
      "
    >
      {/* Studio branding */}

      <div
        className="
          absolute left-0 right-0 top-0
          z-10 px-5 py-5
          text-center sm:py-7
        "
      >
        <p
          className="
            font-display text-xl
            tracking-[0.25em]
            text-[#49121F]
          "
        >
          VELORA
        </p>

        <p
          className="
            mt-1 text-[10px]
            uppercase tracking-[0.15em]
            text-[#101410]/50
          "
        >
          Couture Atelier
        </p>
      </div>

      {/* Illustration canvas */}

      <div
        className="
          relative flex flex-1
          items-center justify-center
          px-4 pb-24 pt-24
        "
      >
        <svg
          viewBox="0 0 400 620"
          role="img"
          aria-label={`${colorName} ${garmentName} fashion illustration`}
          className="
            h-auto w-full
            max-w-[390px]
            overflow-visible
            lg:max-w-[420px]
          "
        >
          <GarmentPatterns {...props} />

          {/* Ground shadow */}

          <ellipse
            cx="200"
            cy="597"
            rx="155"
            ry="9"
            fill="#101410"
            opacity="0.06"
          />

          {/* Neutral dress form */}

          <g
            fill="#C9B5A4"
            stroke="#AE9987"
            strokeWidth="0.8"
          >
            <path
              d="
                M183 22
                H217
                L220 49
                Q247 55 265 68
                Q275 78 269 104
                L247 150
                Q232 180 238 210
                Q251 250 240 285
                H160
                Q149 250 162 210
                Q168 180 153 150
                L131 104
                Q125 78 135 68
                Q153 55 180 49
                Z
              "
            />

            {/* Left arm */}

            <path
              d="
                M135 69
                Q118 68 112 91
                L86 265
                Q86 276 98 277
                L116 268
                L153 113
                Z
              "
            />

            {/* Right arm */}

            <path
              d="
                M265 69
                Q282 68 288 91
                L314 265
                Q314 276 302 277
                L284 268
                L247 113
                Z
              "
            />
          </g>

          {/* Garment rendering */}

          {design.garment === "lehenga" && (
            <Lehenga {...props} />
          )}

          {design.garment === "saree" && (
            <Saree {...props} />
          )}

          {design.garment === "gown" && (
            <Gown {...props} />
          )}

          {design.garment === "anarkali" && (
            <Anarkali {...props} />
          )}
        </svg>
      </div>

      {/* Design caption */}

      <div
        className="
          absolute bottom-0 left-0 right-0
          border-t border-[#C4A579]/25
          bg-[#F3F3F0]
          px-5 py-5 text-center
        "
      >
        <h3
          className="
            font-display text-3xl
            text-[#49121F]
          "
        >
          Custom {garmentName}
        </h3>

        <p
          className="
            mt-1 text-xs
            text-[#101410]/60
          "
        >
          {colorName} / {fabricName}
        </p>

        <p
          className="
            mt-2 text-[10px]
            text-[#101410]/50
          "
        >
          Illustrative design preview
        </p>
      </div>
    </div>
  );
}