import Image from "next/image";
import Link from "next/link";

const philosophy = [
  {
    title: "Heritage & Craft",
    image: "/images/studio/hand-embroidery.webp",
    description:
      "Traditional techniques and intricate detailing interpreted through contemporary couture.",
  },
  {
    title: "Modern Femininity",
    image: "/images/lookbook/modern-romance.webp",
    description:
      "Elegant silhouettes that celebrate individuality, confidence and personal expression.",
  },
  {
    title: "Individual Expression",
    image: "/images/studio/fabric-selection.webp",
    description:
      "Thoughtfully selected textiles and personalized design possibilities for every occasion.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Brand introduction */}

      <section className="grid bg-[#49121F] text-[#EDE5D9] lg:grid-cols-2">

        <div className="flex flex-col justify-center px-7 py-16 sm:px-14 lg:px-[12%] lg:py-16">

          <p className="mb-6 font-display text-xl tracking-[0.25em] text-[#C4A579]">
            VELORA
          </p>

          <h1 className="font-display text-[clamp(3.5rem,5.5vw,6.5rem)] leading-[0.98]">
            Crafted for the Woman You Are
          </h1>

          <div className="my-7 h-px w-20 bg-[#C4A579]" />

          <p className="font-display text-2xl leading-snug text-[#C4A579] sm:text-3xl">
            Where heritage meets contemporary femininity.
          </p>

          <p className="mt-5 max-w-lg text-sm leading-[1.9] text-[#EDE5D9]/80 sm:text-base">
            VELORA brings together the richness of ethnic
            craftsmanship and the elegance of Western couture.
            Our design philosophy celebrates individuality,
            thoughtful artistry and the beauty of personal style.
          </p>

          <Link
            href="/collections"
            className="mt-8 inline-flex w-fit border border-[#C4A579] px-7 py-4 text-xs uppercase tracking-widest text-[#C4A579] transition-colors duration-300 hover:bg-[#C4A579] hover:text-[#49121F]"
          >
            Discover Our Collections
          </Link>

        </div>

        <div className="group relative h-[440px] overflow-hidden sm:h-[520px] lg:h-auto lg:min-h-[600px]">

          <Image
            src="/images/lookbook/royal-bride.webp"
            alt="VELORA signature bridal couture"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover object-[center_35%] transition-transform duration-1000 group-hover:scale-105 motion-reduce:transition-none"
          />

          <div className="pointer-events-none absolute inset-5 border border-white/40" />

        </div>
      </section>

      {/* Design philosophy */}

      <section className="bg-[#FAF9F7] px-5 py-14 sm:px-8 lg:px-[6%] lg:py-20">

        <div className="mx-auto max-w-[1500px]">

          <div className="mb-10 text-center">

            <div className="mx-auto mb-5 h-px w-16 bg-[#C4A579]" />

            <h2 className="font-display text-[clamp(3rem,4.5vw,5rem)] leading-none text-[#49121F]">
              Our Design Philosophy
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#101410]/65">
              A thoughtful balance of tradition,
              contemporary design and individual expression.
            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {philosophy.map((item) => (
              <article key={item.title} className="group">

                <div className="relative aspect-[4/3] overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                  />

                </div>

                <h3 className="mt-5 font-display text-3xl text-[#49121F]">
                  {item.title}
                </h3>

                <div className="my-3 h-px w-12 bg-[#C4A579] transition-[width] duration-500 group-hover:w-24" />

                <p className="max-w-sm text-sm leading-relaxed text-[#101410]/65">
                  {item.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* Appointment invitation */}

      <section className="bg-[#0C2119] px-6 py-14 text-center text-[#EDE5D9] lg:py-16">

        <h2 className="font-display text-4xl sm:text-5xl">
          Discover the VELORA Experience
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#EDE5D9]/75">
          Explore our collections and bespoke design
          possibilities through a personalized consultation.
        </p>

        <Link
          href="/appointment"
          className="mt-7 inline-flex border border-[#C4A579] px-8 py-4 text-xs uppercase tracking-widest text-[#C4A579] transition-colors duration-300 hover:bg-[#C4A579] hover:text-[#0C2119]"
        >
          Book an Appointment
        </Link>

      </section>
    </main>
  );
}