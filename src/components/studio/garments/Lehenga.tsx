import type { GarmentProps } from "@/types/couture";

import {
  FabricPanel,
  GarmentBodice,
  GarmentSleeves,
  DecorativeHem,
  SkirtPleats,
} from "./GarmentDetails";

export default function Lehenga(
  props: GarmentProps
) {
  const { design } = props;

  const width =
    design.silhouette === "flared"
      ? 170
      : design.silhouette === "a-line"
        ? 125
        : 78;

  const skirt = `
    M169 215
    Q200 224 231 215
    Q${200 + width * 0.45} 360
    ${200 + width} 560
    Q200 596
    ${200 - width} 560
    Q${200 - width * 0.45} 360
    169 215
    Z
  `;

  const dupatta = `
    M146 65
    Q109 157 86 267
    Q61 378 38 461
    L78 478
    Q113 360 133 247
    Q150 145 174 81
    Z
  `;

  return (
    <g>
      {/* Blouse */}

      <GarmentSleeves {...props} />

      <GarmentBodice
        {...props}
        bottom={181}
      />

      {/* Skirt */}

      <FabricPanel
        {...props}
        path={skirt}
      />

      <SkirtPleats width={width} />

      {/* Waistband */}

      <path
        d="M169 215Q200 224 231 215L235 230Q200 240 165 230Z"
        fill={design.color}
        stroke="#C4A579"
        strokeWidth="2"
      />

      <DecorativeHem
        width={width - 3}
        y={556}
        minimal={design.embroidery === "minimal"}
      />

      {/* Flowing dupatta */}

      <FabricPanel
        {...props}
        path={dupatta}
        opacity={
          design.fabric === "organza"
            ? 0.58
            : 0.86
        }
      />

      <path
        d="M146 65Q109 157 86 267Q61 378 38 461"
        fill="none"
        stroke="#C4A579"
        strokeWidth="2.5"
      />

      <path
        d="M174 81Q150 145 133 247Q113 360 78 478"
        fill="none"
        stroke="#C4A579"
        strokeWidth="2.5"
      />
    </g>
  );
}