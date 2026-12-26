"use client";

import {
  studioProcess,
} from "@/data/studio-process";

interface ProcessNavigatorProps {
  activeIndex: number;
  onChange: (index: number) => void;
}

export default function ProcessNavigator({
  activeIndex,
  onChange,
}: ProcessNavigatorProps) {
  return (
    <div
      className="
        relative flex gap-5
        overflow-x-auto
        border-b border-[#49121F]/15
        [scrollbar-width:none]
        [&::-webkit-scrollbar]:hidden
        lg:grid lg:grid-cols-6
        lg:gap-0
      "
      role="group"
      aria-label="Bespoke design stages"
    >
      {studioProcess.map((stage, index) => {
        const active = index === activeIndex;

        return (
          <button
            key={stage.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(index)}
            className={`
              group relative
              min-w-[155px] shrink-0
              cursor-pointer px-4
              pb-5 pt-4 text-left
              transition-colors duration-300
              lg:min-w-0 lg:text-center
              ${
                active
                  ? "text-[#49121F]"
                  : "text-[#101410]/50 hover:text-[#49121F]"
              }
            `}
          >
            <span
              className="
                block font-display
                text-xl leading-tight
                sm:text-2xl
              "
            >
              {stage.title}
            </span>

            <span
              className={`
                absolute bottom-0 left-0
                h-[2px] w-full
                origin-center
                bg-[#49121F]
                transition-transform duration-500
                ${
                  active
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-50"
                }
              `}
            />
          </button>
        );
      })}
    </div>
  );
}