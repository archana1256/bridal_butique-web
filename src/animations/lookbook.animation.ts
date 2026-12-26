import gsap from "gsap";

export function animateLookbook(
  root: HTMLElement,
  gallery: HTMLElement
) {
  const media = gsap.matchMedia();

  media.add(
    "(prefers-reduced-motion: no-preference)",
    () => {
      const items = Array.from(
        root.querySelectorAll<HTMLElement>(
          "[data-lookbook-item]"
        )
      );

      const layers = items.flatMap((item) => {
        const image = item.querySelector<HTMLElement>(
          "[data-lookbook-parallax]"
        );

        if (!image) return [];

        return [
          {
            item,
            image,
            moveX: gsap.quickTo(image, "x", {
              duration: 0.7,
              ease: "power3.out",
            }),
          },
        ];
      });

      let frame = 0;

      const update = () => {
        const galleryRect =
          gallery.getBoundingClientRect();

        const center =
          galleryRect.left + galleryRect.width / 2;

        layers.forEach(({ item, moveX }) => {
          const rect = item.getBoundingClientRect();

          const itemCenter =
            rect.left + rect.width / 2;

          const distance =
            (itemCenter - center) /
            Math.max(galleryRect.width, 1);

          const movement = gsap.utils.clamp(
            -12,
            12,
            distance * 24
          );

          moveX(movement);
        });
      };

      const scheduleUpdate = () => {
        cancelAnimationFrame(frame);

        frame = requestAnimationFrame(update);
      };

      gallery.addEventListener(
        "scroll",
        scheduleUpdate,
        { passive: true }
      );

      window.addEventListener(
        "resize",
        scheduleUpdate
      );

      update();

      return () => {
        cancelAnimationFrame(frame);

        gallery.removeEventListener(
          "scroll",
          scheduleUpdate
        );

        window.removeEventListener(
          "resize",
          scheduleUpdate
        );

        layers.forEach(({ image }) => {
          gsap.killTweensOf(image);
        });
      };
    }
  );

  return () => media.revert();
}