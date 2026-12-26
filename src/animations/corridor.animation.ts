import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateCorridor(
  section: HTMLElement,
  onProgress: (progress: number) => void
) {
  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      onProgress(self.progress);
    },
    onRefresh: (self) => {
      onProgress(self.progress);
    },
  });

  return () => trigger.kill();
}