"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Search,
  Menu,
  X,
} from "lucide-react";

import Logo from "@/components/ui/Logo";

const collections = [
  { name: "Bridal Wear", slug: "bridal-wear" },
  { name: "Wedding Gowns", slug: "wedding-gowns" },
  { name: "Mehendi Wear", slug: "mehendi-wear" },
  { name: "Reception Wear", slug: "reception-wear" },
  { name: "Bridesmaid Looks", slug: "bridesmaid-looks" },
  { name: "Boutique Wear", slug: "boutique-wear" },
];

const navClass =
  "whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.13em] transition-colors duration-300 hover:text-burgundy";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [collectionsOpen, setCollectionsOpen] =
    useState(false);

  return (
    <header className="relative bg-ivory text-onyx">
      <nav
        className="
          relative mx-auto grid
          h-[94px] max-w-[1800px]
          grid-cols-[1fr_auto_1fr]
          items-center
          px-5 lg:px-10 xl:px-16
        "
      >
        {/* Left navigation */}

        <div className="hidden items-center gap-5 lg:flex xl:gap-9">
          <div className="group relative">
            <button
              type="button"
              className={`${navClass} flex items-center gap-1.5`}
              onClick={() =>
                setCollectionsOpen(!collectionsOpen)
              }
              aria-expanded={collectionsOpen}
            >
              Collections

              <ChevronDown size={12} />
            </button>

            {/* Collections dropdown */}

            <div
              className={`absolute left-0 top-full z-50 min-w-[230px] pt-6 ${
                collectionsOpen
                  ? "block"
                  : "hidden group-hover:block group-focus-within:block"
              }`}
            >
              <div className="border border-gold/30 bg-ivory p-5 shadow-lg">
                {collections.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/collections/${item.slug}`}
                    onClick={() =>
                      setCollectionsOpen(false)
                    }
                    className="
                      block py-2.5 text-sm
                      transition-colors
                      hover:text-burgundy
                    "
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/custom-design"
            className={navClass}
          >
            Bridal Studio
          </Link>

          <Link
            href="/lookbook"
            className={navClass}
          >
            Lookbook
          </Link>
        </div>

        {/* Mobile menu trigger */}

        <button
          type="button"
          className="w-fit lg:hidden"
          aria-label={
            mobileOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>

        {/* Center logo */}

        <Logo />

        {/* Right navigation */}

        <div
          className="
            flex items-center justify-end
            gap-5 xl:gap-9
          "
        >
          <Link
            href="/about"
            className={`hidden xl:block ${navClass}`}
          >
            About
          </Link>

          <Link
            href="/appointment"
            className={`hidden lg:block ${navClass}`}
          >
            Appointment
          </Link>

          {/* Collection search */}

          <Link
            href="/collections"
            aria-label="Browse collections"
            className="
              inline-flex items-center justify-center
              transition-colors duration-300
              hover:text-burgundy
            "
          >
            <Search
              size={21}
              strokeWidth={1.4}
            />
          </Link>
        </div>
      </nav>

      {/* Mobile navigation */}

      {mobileOpen && (
        <div
          className="
            absolute left-0 top-full z-50
            w-full
            border-t border-gold/30
            bg-ivory
            px-7 py-8
            shadow-xl
            lg:hidden
          "
        >
          <div className="flex flex-col gap-5 font-display text-2xl">
            {[
              ["Collections", "/collections"],
              ["Bridal Studio", "/custom-design"],
              ["Lookbook", "/lookbook"],
              ["About", "/about"],
              ["Appointment", "/appointment"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="
                  transition-colors duration-300
                  hover:text-burgundy
                "
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}