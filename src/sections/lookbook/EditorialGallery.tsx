"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const photographs = [
  {
    title: "The Royal Bride",
    image: "royal-bride.webp",
    category: "Ethnic",
  },
  {
    title: "Intricate Artistry",
    image: "embroidery-detail.webp",
    category: "Details",
  },
  {
    title: "Modern Romance",
    image: "modern-romance.webp",
    category: "Western",
  },
  {
    title: "Timeless Heritage",
    image: "timeless-heritage.webp",
    category: "Ethnic",
  },
  {
    title: "Golden Hour",
    image: "golden-hour.webp",
    category: "Ethnic",
  },
  {
    title: "After Hours",
    image: "after-hours.webp",
    category: "Western",
  },
  {
    title: "Soft Celebrations",
    image: "soft-celebrations.webp",
    category: "Western",
  },
  {
    title: "Finishing Touches",
    image: "finishing-touches.webp",
    category: "Details",
  },
];

const filters = ["All", "Ethnic", "Western", "Details"];

export default function EditorialGallery() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState<number | null>(null);

  const dialog = useRef<HTMLDialogElement>(null);

  const filtered = photographs.filter(
    (item) => filter === "All" || item.category === filter
  );

  function navigate(direction: number) {
    setActive((previous) =>
      previous === null
        ? null
        : (previous + direction + filtered.length) %
          filtered.length
    );
  }

  useEffect(() => {
    if (active !== null && !dialog.current?.open) {
      dialog.current?.showModal();
    }
  }, [active]);

  function closeViewer() {
    dialog.current?.close();
    setActive(null);
  }

  return (
    <section className="bg-[#FAF9F7] px-5 py-12 lg:px-[6%] lg:py-16">
      <div className="mx-auto max-w-[1600px]">

        {/* Filters */}

        <div className="mb-10 flex flex-wrap justify-center gap-5 border-b border-[#C4A579]/30 sm:gap-10">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`cursor-pointer border-b-2 px-2 pb-4 text-sm transition-colors ${
                filter === item
                  ? "border-[#49121F] text-[#49121F]"
                  : "border-transparent text-black/50 hover:text-[#49121F]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Editorial gallery */}

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-7">
          {filtered.map((item, index) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setActive(index)}
              className={`group cursor-zoom-in text-left ${
                index % 4 === 1 || index % 4 === 3
                  ? "lg:mt-12"
                  : ""
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#17382A]">
                <Image
                  src={`/images/lookbook/${item.image}`}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />

                <div className="pointer-events-none absolute inset-3 border border-white/40" />
              </div>

              <h2 className="mt-4 font-display text-xl text-[#49121F] sm:text-3xl">
                {item.title}
              </h2>

              <p className="mt-1 text-xs text-black/50">
                {item.category}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen viewer */}

      <dialog
        ref={dialog}
        aria-label="Lookbook photograph viewer"
        onClose={() => setActive(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") navigate(1);
          if (event.key === "ArrowLeft") navigate(-1);
        }}
        className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none bg-[#101410] p-0 text-white backdrop:bg-black/90"
      >
        {active !== null && filtered[active] && (
          <div className="relative flex h-full flex-col items-center justify-center px-14 py-16">

            <button
              onClick={closeViewer}
              aria-label="Close viewer"
              className="absolute right-5 top-5 z-20 cursor-pointer text-4xl"
            >
              ×
            </button>

            <div className="relative h-full w-full">
              <Image
                src={`/images/lookbook/${filtered[active].image}`}
                alt={filtered[active].title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              onClick={() => navigate(-1)}
              aria-label="Previous photograph"
              className="absolute left-4 top-1/2 cursor-pointer text-4xl text-[#C4A579]"
            >
              ‹
            </button>

            <button
              onClick={() => navigate(1)}
              aria-label="Next photograph"
              className="absolute right-4 top-1/2 cursor-pointer text-4xl text-[#C4A579]"
            >
              ›
            </button>

            <h3 className="mt-4 font-display text-3xl">
              {filtered[active].title}
            </h3>

            <p className="mt-2 text-xs text-white/60">
              {active + 1} / {filtered.length}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}