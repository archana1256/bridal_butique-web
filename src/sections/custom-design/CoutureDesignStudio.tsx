"use client";

import GarmentPreview from "@/components/studio/GarmentPreview";

import {
  useCoutureDesign,
} from "@/hooks/useCoutureDesign";

import {
  garmentOptions,
  coutureColors,
  necklineOptions,
  silhouetteOptions,
  sleeveOptions,
} from "@/data/couture-options";

import { fabricOptions } from "@/data/fabrics";
import { embroideryOptions } from "@/data/embroidery";

import type {
  CoutureDesign,
  DesignOption,
} from "@/types/couture";

interface OptionGroupProps<T extends string> {
  title: string;
  options: DesignOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

function OptionGroup<T extends string>({
  title,
  options,
  value,
  onChange,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="border-b border-[#C4A579]/25 pb-6">
      <legend
        className="
          mb-4 font-display text-2xl
          text-[#49121F]
        "
      >
        {title}
      </legend>

      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={`
              cursor-pointer border
              px-4 py-3 text-xs
              transition-colors duration-300
              ${
                value === option.id
                  ? "border-[#49121F] bg-[#49121F] text-white"
                  : "border-[#C4A579]/50 text-[#49121F] hover:border-[#49121F]"
              }
            `}
          >
            {option.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function CoutureDesignStudio() {
  const {
    design,
    updateDesign,
    resetDesign,
    availableSilhouettes,
  } = useCoutureDesign();

  function update<K extends keyof CoutureDesign>(
    key: K,
    value: CoutureDesign[K]
  ) {
    updateDesign(key, value);
  }

  return (
    <section
      id="couture-studio"
      className="
        scroll-mt-28
        bg-[#FAF9F7]
        px-5 py-16
        sm:px-8 sm:py-20
        lg:px-[6%] lg:py-28
      "
    >
      <div className="mx-auto max-w-[1600px]">

        {/* Heading */}

        <div className="mb-14 text-center">
          <div className="mx-auto mb-6 h-px w-20 bg-[#C4A579]" />

          <h2
            className="
              font-display
              text-[clamp(3rem,5.5vw,6rem)]
              leading-none
              text-[#49121F]
            "
          >
            Your Vision, Our Craft
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-xl
              text-sm leading-relaxed
              text-[#101410]/65
              sm:text-base
            "
          >
            Explore silhouettes, textiles,
            colours and intricate details to
            create an ensemble that reflects
            your individuality.
          </p>
        </div>

        <div
          className="
            grid items-start gap-8
            lg:grid-cols-[48%_52%]
            lg:gap-0
          "
        >
          {/* Live garment preview */}

          <div className="lg:sticky lg:top-28">
            <GarmentPreview design={design} />
          </div>

          {/* Customization panel */}

          <div
            className="
              flex flex-col gap-7
              lg:px-[9%]
            "
          >
            <OptionGroup
              title="Choose Your Garment"
              options={garmentOptions}
              value={design.garment}
              onChange={(value) =>
                update("garment", value)
              }
            />

            {/* Colour selection */}

            <fieldset
              className="
                border-b border-[#C4A579]/25
                pb-6
              "
            >
              <legend
                className="
                  mb-4 font-display
                  text-2xl text-[#49121F]
                "
              >
                Colour Palette
              </legend>

              <div className="flex flex-wrap gap-3">
                {coutureColors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    title={color.name}
                    aria-label={color.name}
                    aria-pressed={
                      design.color === color.hex
                    }
                    onClick={() =>
                      update("color", color.hex)
                    }
                    className={`
                      h-10 w-10 cursor-pointer
                      rounded-full
                      border transition-transform
                      hover:scale-110
                      ${
                        design.color === color.hex
                          ? "border-[#49121F] ring-2 ring-[#C4A579] ring-offset-2"
                          : "border-black/15"
                      }
                    `}
                    style={{
                      backgroundColor: color.hex,
                    }}
                  />
                ))}
              </div>

              <p className="mt-4 text-xs text-[#49121F]">
                {
                  coutureColors.find(
                    (color) =>
                      color.hex === design.color
                  )?.name
                }
              </p>
            </fieldset>

            <OptionGroup
              title="Fabric"
              options={fabricOptions}
              value={design.fabric}
              onChange={(value) =>
                update("fabric", value)
              }
            />

            {availableSilhouettes.length > 1 && (
              <OptionGroup
                title="Silhouette"
                options={silhouetteOptions.filter(
                  (option) =>
                    availableSilhouettes.includes(
                      option.id
                    )
                )}
                value={design.silhouette}
                onChange={(value) =>
                  update("silhouette", value)
                }
              />
            )}

            <OptionGroup
              title="Neckline"
              options={necklineOptions}
              value={design.neckline}
              onChange={(value) =>
                update("neckline", value)
              }
            />

            <OptionGroup
              title="Sleeves"
              options={sleeveOptions.filter(
                (option) =>
                  design.neckline !== "off-shoulder" ||
                  option.id === "sleeveless" ||
                  option.id === "short"
              )}
              value={design.sleeves}
              onChange={(value) =>
                update("sleeves", value)
              }
            />

            <OptionGroup
              title="Embroidery"
              options={embroideryOptions}
              value={design.embroidery}
              onChange={(value) =>
                update("embroidery", value)
              }
            />

            <button
              type="button"
              onClick={resetDesign}
              className="
                min-h-[52px]
                cursor-pointer
                border border-[#49121F]
                px-6 py-4
                text-xs font-medium
                uppercase tracking-widest
                text-[#49121F]
                transition-colors duration-300
                hover:bg-[#49121F]
                hover:text-white
              "
            >
              Reset Design
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}