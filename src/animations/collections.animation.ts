import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// COLLECTIONS PAGE HERO ANIMATION
// ==========================================

export function animateCollectionsHero(root: HTMLElement) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  const context = gsap.context(() => {
    const models = Array.from(
      root.querySelectorAll<HTMLElement>(
        "[data-collection-hero-model]"
      )
    ).filter((model) => model.getClientRects().length > 0);

    const timeline = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    if (models.length > 0) {
      timeline.fromTo(
        models,
        {
          x: (index: number) =>
            index % 2 === 0 ? -35 : 35,
          y: 12,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.12,
          clearProps: "transform,opacity",
        },
        0
      );
    }

    timeline
      .from(
        "[data-collection-hero-line]",
        {
          yPercent: 110,
          duration: 0.95,
          stagger: 0.12,
        },
        0.15
      )
      .from(
        "[data-collection-hero-rule]",
        {
          scaleX: 0,
          transformOrigin: "center center",
          duration: 0.75,
        },
        0.55
      )
      .from(
        "[data-collection-hero-copy]",
        {
          y: 15,
          duration: 0.85,
          stagger: 0.12,
        },
        0.65
      );
  }, root);

  return () => context.revert();
}

// ==========================================
// HOMEPAGE COLLECTION ARCH ANIMATION
// ==========================================

export function animateCollections(root: HTMLElement) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reducedMotion) return;

  const cleanups: Array<() => void> = [];

  const context = gsap.context(() => {
    const items = root.querySelectorAll<HTMLElement>(
      "[data-collection-item]"
    );

    items.forEach((item) => {
      const image = item.querySelector<HTMLElement>(
        "[data-collection-image]"
      );

      const outline = item.querySelector<SVGPathElement>(
        "[data-collection-outline]"
      );

      const title = item.querySelector<HTMLElement>(
        "[data-collection-title]"
      );

      const underline = item.querySelector<HTMLElement>(
        "[data-collection-underline]"
      );

      if (!image || !outline || !title || !underline) {
        return;
      }

      const length = outline.getTotalLength();

      gsap.set(outline, {
        strokeDasharray: length,
        strokeDashoffset: length,
        opacity: 0,
      });

      gsap.set(underline, {
        scaleX: 0,
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        paused: true,
        defaults: {
          ease: "power2.out",
        },
      });

      timeline
        .to(
          image,
          {
            scale: 1.07,
            duration: 0.8,
          },
          0
        )
        .to(
          outline,
          {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 0.9,
          },
          0
        )
        .to(
          title,
          {
            y: -2,
            duration: 0.4,
          },
          0
        )
        .to(
          underline,
          {
            scaleX: 1,
            duration: 0.5,
          },
          0.1
        );

      const enter = () => {
        timeline.play();
      };

      const leave = () => {
        timeline.reverse();
      };

      item.addEventListener("mouseenter", enter);
      item.addEventListener("mouseleave", leave);
      item.addEventListener("focusin", enter);
      item.addEventListener("focusout", leave);

      cleanups.push(() => {
        item.removeEventListener("mouseenter", enter);
        item.removeEventListener("mouseleave", leave);
        item.removeEventListener("focusin", enter);
        item.removeEventListener("focusout", leave);
      });
    });
  }, root);

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    context.revert();
  };
}