import Link from "next/link";
import LookbookHero from "./LookbookHero";
import EditorialGallery from "./EditorialGallery";

export default function LookbookPage() {
  return (
    <main>
      <LookbookHero />

      <EditorialGallery />

      <section className="bg-[#0C2119] px-6 py-14 text-center text-[#EDE5D9] lg:py-16">
        <h2 className="font-display text-4xl sm:text-5xl">
          Discover Your Signature Style
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#EDE5D9]/70">
          Explore our collections through a personalized
          appointment at the VELORA studio.
        </p>

        <Link
          href="/appointment"
          className="mt-7 inline-flex border border-[#C4A579] px-8 py-4 text-xs uppercase tracking-widest text-[#C4A579] transition-colors hover:bg-[#C4A579] hover:text-[#0C2119]"
        >
          Book an Appointment
        </Link>
      </section>
    </main>
  );
}