import type { GarmentProps } from "@/types/couture";

import {
  FabricPanel,
  GarmentSleeves,
  GarmentBodice,
  DecorativeHem,
  SkirtPleats,
} from "./GarmentDetails";

export default function Anarkali(
  props: GarmentProps
) {
  const width =
    props.design.silhouette === "flared"
      ? 157
      : 108;

  const skirt = `
    M169 161
    Q200 168 231 161
    Q${200 + width * 0.45} 345
    ${200 + width} 560
    Q200 596
    ${200 - width} 560
    Q${200 - width * 0.45} 345
    169 161
    Z
  `;

  return (
    <g>
      {/* Long flowing skirt */}

      <FabricPanel
        {...props}
        path={skirt}
      />

      <SkirtPleats
        width={width}
        top={170}
        bottom={555}
      />

      {/* Upper garment */}

      <GarmentSleeves {...props} />

      <GarmentBodice
        {...props}
        bottom={161}
      />

      <path
        d="M169 161Q200 169 231 161"
        stroke="#C4A579"
        strokeWidth="2"
        fill="none"
      />

      {/* Decorative front detailing */}

      {props.design.embroidery !== "minimal" && (
        <g
          fill="none"
          stroke="#C4A579"
          opacity="0.8"
        >
          <path
            d="M190 169Q182 350 170 565"
            strokeWidth="1.3"
          />

          <path
            d="M210 169Q218 350 230 565"
            strokeWidth="1.3"
          />
        </g>
      )}

      <DecorativeHem
        width={width - 3}
        y={556}
        minimal={
          props.design.embroidery === "minimal"
        }
      />
    </g>
  );
}