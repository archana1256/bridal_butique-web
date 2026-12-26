import Image from "next/image";
import Link from "next/link";

const consultationDetails = [
  "Personal style and design consultation",
  "Fabric and craftsmanship exploration",
  "Individual silhouette recommendations",
  "Personalized fitting experience",
];

export default function PrivateConsultation() {
  return (
    <section
      id="private-consultation"
      className="
        overflow-hidden
        bg-[#49121F]
        px-5 py-16
        text-[#EDE5D9]
        sm:px-8 sm:py-20
       lg:px-[6%] lg:py-16
       "
    >
      <div
        className="
          mx-auto grid max-w-[1600px]
          items-center gap-10
          lg:grid-cols-[48%_52%]
          lg:gap-0
        "
      >
        {/* Boutique photography */}

        <div
          className="
            group relative
            mx-auto w-full
            max-w-[650px]
            lg:max-w-none
          "
        >
          {/* Offset gold frame */}

          <div
            className="
              pointer-events-none
              absolute -bottom-3
              -left-3 hidden
              h-full w-full
              border border-[#C4A579]/60
              lg:block
            "
          />

          <div
            className="
            relative
            h-[360px]
            overflow-hidden
            sm:h-[440px]
            lg:h-[540px]
            xl:h-[600px]
          "
          >
            <Image
  src="/images/custom-design/consultation/private-consultation.webp"
  alt="VELORA private bridal consultation studio"
  fill
  sizes="(max-width: 1023px) 100vw, 45vw"
  className="
    object-cover
    object-center
    transition-transform
    duration-[1600ms]
    ease-out
    group-hover:scale-105
    motion-reduce:transform-none
  "
/>

            <div
              className="
                pointer-events-none
                absolute inset-4
                border border-white/35
                sm:inset-6
              "
            />
          </div>
        </div>

        {/* Consultation content */}

        <div
          className="
            py-3
            lg:px-[13%]
            lg:py-10
          "
        >
          <div
            className="
              mb-7 h-px w-20
              bg-[#C4A579]
            "
          />

          <h2
            className="
              font-display
             text-[clamp(3rem,4.5vw,5rem)]
              leading-[0.95]
              tracking-[-0.025em]
            "
          >
            Your Story
            <span className="block">
              Begins Here
            </span>
          </h2>

          <p
            className="
              mt-7 font-display
              text-2xl leading-snug
              text-[#C4A579]
              sm:text-3xl
            "
          >
            An ensemble as individual
            as the woman wearing it.
          </p>

          <p
            className="
              mt-5 max-w-[450px]
              text-sm leading-[1.9]
              text-[#EDE5D9]/75
              sm:text-base
            "
          >
            Discover the possibilities of
            bespoke couture through a private
            consultation. Share your inspiration,
            explore your preferences and begin
            creating an ensemble that reflects
            your personal style.
          </p>

          {/* Consultation experience */}

          <div className="mt-8">
            {consultationDetails.map((detail) => (
              <div
                key={detail}
                className="
                  flex items-center
                  gap-4 border-b
                  border-[#C4A579]/25
                  py-4 text-sm
                  text-[#EDE5D9]/90
                "
              >
                <span
                  className="
                    h-px w-5 shrink-0
                    bg-[#C4A579]
                  "
                />

                {detail}
              </div>
            ))}
          </div>

          {/* Appointment CTA */}

          <Link
            href="/appointment"
            className="
              group relative mt-9
              inline-flex min-h-[56px]
              w-full items-center
              justify-center
              overflow-hidden
              border border-[#C4A579]
              px-8 py-4
              text-center text-[11px]
              font-medium uppercase
              tracking-[0.15em]
              text-[#C4A579]
              transition-colors
              duration-500
              hover:text-[#49121F]
              sm:w-auto
            "
          >
            <span
              className="
                absolute inset-0
                origin-left scale-x-0
                bg-[#C4A579]
                transition-transform
                duration-500
                group-hover:scale-x-100
                motion-reduce:transition-none
              "
            />

            <span className="relative">
              Reserve Your Consultation
            </span>
          </Link>

          <p
            className="
              mt-4 text-xs
              leading-relaxed
              text-[#EDE5D9]/50
            "
          >
            Discover a personalized approach
            to bridal and contemporary couture.
          </p>
        </div>
      </div>
    </section>
  );
}