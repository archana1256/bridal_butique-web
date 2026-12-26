import gsap from "gsap";

// BRIDAL STUDIO HERO ANIMATION

export function animateStudioHero(root: HTMLElement) {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const context = gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    timeline
      .from(
        "[data-studio-hero-image]",
        {
          clipPath: "inset(0% 100% 0% 0%)",
          duration: 1.4,
        },
        0
      )
      .from(
        "[data-studio-hero-photo]",
        {
          scale: 1.12,
          duration: 1.8,
        },
        0
      )
      .from(
        "[data-studio-hero-line]",
        {
          yPercent: 115,
          duration: 1,
          stagger: 0.13,
        },
        0.15
      )
      .from(
        "[data-studio-hero-rule]",
        {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.8,
        },
        0.6
      )
      .from(
        "[data-studio-hero-copy]",
        {
          y: 18,
          duration: 0.85,
          stagger: 0.12,
        },
        0.65
      );
  }, root);

  return () => context.revert();
}

// BESPOKE JOURNEY ANIMATION

export function animateStudioStage(root: HTMLElement) {
  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const context = gsap.context(() => {
    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    timeline
      .fromTo(
        "[data-stage-image]",
        {
          clipPath: "inset(0% 100% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.85,
        },
        0
      )
      .fromTo(
        "[data-stage-photo]",
        {
          scale: 1.08,
        },
        {
          scale: 1,
          duration: 1.1,
        },
        0
      )
      .fromTo(
        "[data-stage-title]",
        {
          y: 24,
        },
        {
          y: 0,
          duration: 0.7,
        },
        0.15
      )
      .fromTo(
        "[data-stage-copy]",
        {
          y: 12,
        },
        {
          y: 0,
          duration: 0.65,
          stagger: 0.08,
        },
        0.25
      );
  }, root);

  return () => context.revert();
}

// EXISTING STUDIO IMAGE TRANSITION

export function animateStudioImage(
  root: HTMLElement
): gsap.core.Timeline {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const photograph =
    root.querySelector<HTMLElement>(
      "[data-studio-photograph]"
    );

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  // Accessible transition for reduced-motion users

  if (reducedMotion) {
    timeline.set(root, {
      clipPath: "inset(0% 0% 0% 0%)",
    });

    if (photograph) {
      timeline.set(photograph, {
        scale: 1,
      });
    }

    // Allow the caller's onComplete callback to run.
    timeline.to({}, { duration: 0.01 });

    return timeline;
  }

  // Reveal the incoming photograph

  timeline.fromTo(
    root,
    {
      clipPath: "inset(0% 100% 0% 0%)",
    },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 0.9,
      ease: "power3.inOut",
    },
    0
  );

  // Smooth photographic zoom

  if (photograph) {
    timeline.fromTo(
      photograph,
      {
        scale: 1.08,
      },
      {
        scale: 1,
        duration: 1.2,
        ease: "power3.out",
      },
      0
    );
  }

  return timeline;
}