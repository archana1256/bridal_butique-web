import Link from "next/link";

const explore = [
  { name: "Home", href: "/" },
  { name: "Collections", href: "/collections" },
  { name: "Bridal Studio", href: "/custom-design" },
  { name: "Lookbook", href: "/lookbook" },
  { name: "About VELORA", href: "/about" },
];

const collections = [
  { name: "Bridal Wear", href: "/collections/bridal-wear" },
  { name: "Wedding Gowns", href: "/collections/wedding-gowns" },
  { name: "Mehendi Wear", href: "/collections/mehendi-wear" },
  { name: "Reception Wear", href: "/collections/reception-wear" },
  { name: "Bridesmaid Looks", href: "/collections/bridesmaid-looks" },
  { name: "Boutique Wear", href: "/collections/boutique-wear" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0C2119] text-[#EDE5D9]">

      <div className="mx-auto max-w-[1600px] px-6 py-14 sm:px-10 lg:px-[6%] lg:py-16">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">

          {/* Brand */}

          <div>
            <Link
              href="/"
              className="inline-block font-display text-5xl tracking-[0.15em] text-[#C4A579]"
            >
              VELORA
            </Link>

            <p className="mt-3 font-display text-xl">
              Where Wedding Dreams Take Form
            </p>

            <div className="my-5 h-px w-14 bg-[#C4A579]" />

            <p className="max-w-[280px] text-sm leading-[1.9] text-[#EDE5D9]/65">
              Celebrating femininity through timeless
              bridal couture, contemporary silhouettes
              and thoughtful craftsmanship.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h3 className="mb-5 font-display text-2xl text-[#C4A579]">
              Explore
            </h3>

            <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3">
              {explore.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#EDE5D9]/70 transition-colors hover:text-[#C4A579]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Collections */}

          <div>
            <h3 className="mb-5 font-display text-2xl text-[#C4A579]">
              Collections
            </h3>

            <nav aria-label="Footer collections" className="flex flex-col items-start gap-3">
              {collections.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#EDE5D9]/70 transition-colors hover:text-[#C4A579]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Appointment */}

          <div>
            <h3 className="mb-5 font-display text-2xl text-[#C4A579]">
              Visit Our Atelier
            </h3>

            <p className="max-w-[280px] text-sm leading-[1.9] text-[#EDE5D9]/70">
              Discover your signature style through
              a personalized bridal consultation.
            </p>

            <Link
              href="/appointment"
              className="mt-6 inline-flex border border-[#C4A579] px-6 py-4 text-[11px] uppercase tracking-widest text-[#C4A579] transition-colors duration-300 hover:bg-[#C4A579] hover:text-[#0C2119]"
            >
              Book an Appointment
            </Link>
          </div>

        </div>

        {/* Bottom footer */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C4A579]/25 pt-6 sm:flex-row">

          <p className="text-xs text-[#EDE5D9]/50">
            © {new Date().getFullYear()} VELORA. All rights reserved.
          </p>

          <p className="font-display text-base tracking-wider text-[#C4A579]">
            Bridal & Contemporary Couture
          </p>

        </div>
      </div>
    </footer>
  );
}