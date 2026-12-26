"use client";

import { useCallback, useState } from "react";

import type {
  CoutureDesign,
} from "@/types/couture";

import {
  defaultCoutureDesign,
  garmentSilhouettes,
} from "@/data/couture-options";

export function useCoutureDesign() {
  const [design, setDesign] = useState<CoutureDesign>(
    () => ({ ...defaultCoutureDesign })
  );

  const updateDesign = useCallback(
    <K extends keyof CoutureDesign>(
      key: K,
      value: CoutureDesign[K]
    ) => {
      setDesign((previous) => {
        const next: CoutureDesign = {
          ...previous,
          [key]: value,
        };

        // Ensure the silhouette is compatible
        // with the selected garment.

        const allowedSilhouettes =
          garmentSilhouettes[next.garment];

        if (
          !allowedSilhouettes.includes(next.silhouette)
        ) {
          next.silhouette = allowedSilhouettes[0];
        }

        // Off-shoulder designs use compatible sleeves.

        if (
          next.neckline === "off-shoulder" &&
          next.sleeves !== "sleeveless" &&
          next.sleeves !== "short"
        ) {
          next.sleeves = "short";
        }

        return next;
      });
    },
    []
  );

  const resetDesign = useCallback(() => {
    setDesign({ ...defaultCoutureDesign });
  }, []);

  return {
    design,
    updateDesign,
    resetDesign,
    availableSilhouettes:
      garmentSilhouettes[design.garment],
  };
}