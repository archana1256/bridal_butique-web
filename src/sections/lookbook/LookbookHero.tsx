import Image from "next/image";

export default function LookbookHero() {
  return (
    <section className="relative isolate flex min-h-[360px] items-center justify-center overflow-hidden bg-[#49121F] px-6 py-16 text-center text-[#EDE5D9] lg:min-h-[440px]">
      <Image
        src="/images/lookbook/royal-bride.webp"
        alt="VELORA bridal editorial"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[center_35%]"
      />

      <div className="absolute inset-0 -z-10 bg-[#300C15]/75" />

      <div className="max-w-3xl">
        <div className="mx-auto mb-6 h-px w-20 bg-[#C4A579]" />

        <h1 className="font-display text-[clamp(4rem,8vw,8rem)] leading-none">
          The Lookbook
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#EDE5D9]/85 sm:text-base">
          An editorial exploration of bridal traditions,
          contemporary silhouettes and timeless craftsmanship.
        </p>
      </div>
    </section>
  );
}