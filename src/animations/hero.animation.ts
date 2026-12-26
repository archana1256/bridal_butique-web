import gsap from "gsap";

export function animateHero(root: HTMLElement) {
  const select = gsap.utils.selector(root);

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  timeline

    // Background curtain reveal

    .fromTo(
      select("[data-hero-background]"),
      {
        scale: 1.06,
        clipPath: "inset(0 100% 0 0)",
      },
      {
        scale: 1,
        clipPath: "inset(0 0% 0 0)",
        duration: 1.5,
      },
      0
    )

    // Left supporting model

    .fromTo(
      select('[data-model-position="left"]'),
      {
        x: -35,
        y: 25,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 1.4,
      },
      0.4
    )

    // Right supporting model

    .fromTo(
      select('[data-model-position="right"]'),
      {
        x: 35,
        y: 25,
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 1.4,
      },
      0.5
    )

    // Central foreground model

    .fromTo(
      select('[data-model-position="center"]'),
      {
        y: 40,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
      },
      0.65
    )

    // Heading reveal

    .fromTo(
      select("[data-hero-line]"),
      {
        yPercent: 110,
      },
      {
        yPercent: 0,
        duration: 1.1,
        stagger: 0.12,
      },
      0.65
    )

    // Supporting text and button

    .fromTo(
      select("[data-hero-content]"),
      {
        y: 18,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.12,
        duration: 0.8,
      },
      1
    )

    // Botanical decoration

    .fromTo(
      select("[data-hero-floral]"),
      {
        x: -25,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 0.7,
        duration: 1.3,
      },
      0.9
    );

  return timeline;
}