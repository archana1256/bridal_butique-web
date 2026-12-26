import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  categories,
  getCategory,
  getOutfitsByCategory,
} from "@/data/collections";

import CollectionCard from "@/components/collections/CollectionCard";

interface PageProps {
  params: Promise<{
    category: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;

  const collection = getCategory(category);

  if (!collection) {
    return {
      title: "Collection Not Found",
    };
  }

  return {
    title: `${collection.name} | VELORA`,
    description: collection.description,
  };
}

export default async function CategoryPage({
  params,
}: PageProps) {
  const { category } = await params;

  const collection = getCategory(category);

  if (!collection) {
    notFound();
  }

  const categoryOutfits = getOutfitsByCategory(
    collection.slug
  );

  const modelImage = collection.image;
  
  return (
    <main className="bg-porcelain">

      {/* ========================================
          CATEGORY HERO
      ======================================== */}

      <section
        className="
          relative isolate overflow-visible
          bg-burgundy text-porcelain
        "
      >
        {/* Background layer */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            overflow-hidden
          "
        >
          <div
            className="
              absolute inset-0
              bg-gradient-to-r
              from-[#300C15]
              via-[#49121F]
              to-[#49121F]
            "
          />
        </div>

        {/* Model overlapping navbar */}

        <div
          className="
            pointer-events-none
            relative z-20
            order-2
            mx-auto
            h-[440px] w-full
            sm:h-[520px]
            lg:absolute
            lg:-top-[58px]
            lg:bottom-0
            lg:right-[2%]
            lg:mx-0
            lg:h-auto
            lg:w-[54%]
            xl:-top-[68px]
            xl:right-[4%]
            xl:w-[52%]
          "
        >
          <Image
            src={modelImage}
            alt={`${collection.name} by VELORA`}
            fill
            priority
            sizes="
              (max-width: 1023px) 100vw,
              54vw
            "
            className="
              select-none
              object-contain
              object-bottom
            "
          />
        </div>

        {/* Hero content */}

        <div
          className="
            relative z-30
            mx-auto flex
            max-w-[1800px]
            flex-col justify-center
            px-7 py-12
            sm:px-12
            lg:min-h-[580px]
            lg:px-[7%]
            lg:py-16
            xl:min-h-[620px]
            2xl:min-h-[680px]
          "
        >
          <div
            className="
              w-full
              lg:w-[47%]
              xl:max-w-[650px]
            "
          >
            <Link
              href="/collections"
              className="
                mb-8 inline-block
                border-b border-gold/50
                pb-2 text-[11px]
                uppercase tracking-[0.16em]
                text-gold
                transition-colors
                hover:text-porcelain
                lg:mb-12
              "
            >
              All Collections
            </Link>

            <h1
              className="
                font-display
                text-[clamp(52px,6.4vw,112px)]
                font-medium
                leading-[0.98]
                tracking-[-0.025em]
                text-porcelain
              "
            >
              {collection.name}
            </h1>

            <div
              className="
                my-7 h-px w-24
                bg-gold
                lg:my-9
              "
            />

            <p
              className="
                max-w-[420px]
                text-sm
                leading-[1.85]
                text-porcelain/80
                sm:text-base
              "
            >
              {collection.description}
            </p>

            <a
              href="#category-outfits"
              className="
                group relative
                mt-8 inline-flex
                min-h-[52px]
                items-center justify-center
                overflow-hidden
                border border-gold
                px-8 py-4
                text-[11px]
                font-medium uppercase
                tracking-[0.15em]
                text-gold
                transition-colors duration-500
                hover:text-burgundy
                lg:mt-10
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
                Explore Collection
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================
          CATEGORY OUTFITS
      ======================================== */}

      <section
        id="category-outfits"
        className="
          mx-auto max-w-[1500px]
          scroll-mt-28
          px-5 py-16
          sm:px-8 lg:px-[5%] lg:py-24
        "
      >
        <div className="mb-12 text-center">
          <h2
            className="
              font-display text-5xl
              text-burgundy lg:text-7xl
            "
          >
            Discover the Ensembles
          </h2>

          <p className="mt-4 text-sm text-onyx/60">
            {categoryOutfits.length} signature designs
          </p>
        </div>

        <div
          className="
            grid grid-cols-2 items-start
            gap-x-5 gap-y-10
            lg:grid-cols-3 lg:gap-10
          "
        >
          {categoryOutfits.map((outfit, index) => (
            <CollectionCard
              key={outfit.id}
              outfit={outfit}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ========================================
          OTHER COLLECTIONS
      ======================================== */}

      <section
        className="
          border-t border-gold/30
          px-6 py-16 text-center
        "
      >
        <h2
          className="
            font-display text-4xl
            text-burgundy
          "
        >
          Discover More Collections
        </h2>

        <div
          className="
            mt-8 flex flex-wrap
            justify-center gap-x-8 gap-y-5
          "
        >
          {categories
            .filter((item) => item.slug !== category)
            .map((item) => (
              <Link
                key={item.slug}
                href={`/collections/${item.slug}`}
                className="
                  border-b border-gold/40
                  pb-2 text-sm text-burgundy
                  transition-colors
                  hover:border-burgundy
                "
              >
                {item.name}
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}