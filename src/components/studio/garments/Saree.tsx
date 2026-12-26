import type { GarmentProps } from "@/types/couture";

import {
  FabricPanel,
  GarmentBodice,
  GarmentSleeves,
} from "./GarmentDetails";

export default function Saree(
  props: GarmentProps
) {
  const skirt = `
    M169 211
    Q200 220 231 211
    Q246 340 267 565
    Q200 588 133 565
    Q153 340 169 211
    Z
  `;

  const pallu = `
    M243 65
    L268 79
    Q225 166 177 243
    Q157 355 149 539
    L110 526
    Q119 344 138 230
    Q188 143 243 65
    Z
  `;

  return (
    <g>
      {/* Fitted blouse */}

      <GarmentSleeves {...props} />

      <GarmentBodice
        {...props}
        bottom={181}
      />

      {/* Draped lower garment */}

      <FabricPanel
        {...props}
        path={skirt}
      />

      {[154, 174, 194, 214, 234, 254].map(
        (x, index) => (
          <path
            key={x}
            d={`
              M${176 + index * 9} 226
              Q${x} 390
              ${x} 566
            `}
            stroke="#000"
            strokeWidth="1.4"
            opacity="0.17"
            fill="none"
          />
        )
      )}

      <path
        d="M135 552Q200 575 265 552"
        fill="none"
        stroke="#C4A579"
        strokeWidth="3"
      />

      {/* Shoulder pallu */}

      <FabricPanel
        {...props}
        path={pallu}
        opacity={
          props.design.fabric === "organza"
            ? 0.65
            : 1
        }
      />

      <path
        d="M243 65Q188 143 138 230Q119 344 110 526"
        stroke="#C4A579"
        strokeWidth="3"
        fill="none"
      />

      <path
        d="M268 79Q225 166 177 243Q157 355 149 539"
        stroke="#C4A579"
        strokeWidth="3"
        fill="none"
      />

      <path
        d="M112 514L150 527"
        stroke="#C4A579"
        strokeWidth="2"
      />
    </g>
  );
}