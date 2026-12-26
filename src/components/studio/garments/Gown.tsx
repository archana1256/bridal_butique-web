import type {
    GarmentProps,
    SilhouetteType,
  } from "@/types/couture";
  
  import {
    FabricPanel,
    GarmentSleeves,
    getNeckline,
  } from "./GarmentDetails";
  
  const skirtPaths: Record<SilhouetteType, string> = {
    "a-line": `
      Q252 350 340 560
      Q200 592 60 560
      Q148 350 169 181
    `,
  
    "ball-gown": `
      Q326 230 378 560
      Q200 608 22 560
      Q74 230 169 181
    `,
  
    mermaid: `
      Q266 270 244 385
      Q232 433 343 560
      Q200 596 57 560
      Q168 433 156 385
      Q134 270 169 181
    `,
  
    straight: `
      Q254 310 265 560
      Q200 580 135 560
      Q146 310 169 181
    `,
  
    flared: `
      Q270 340 360 560
      Q200 600 40 560
      Q130 340 169 181
    `,
  };
  
  export default function Gown(
    props: GarmentProps
  ) {
    const { design } = props;
  
    const neckline = getNeckline(
      design.neckline
    );
  
    const gownPath = `
      ${neckline}
      Q246 116 236 139
      L231 181
      ${skirtPaths[design.silhouette]}
      L164 139
      Q154 116 ${
        design.neckline === "off-shoulder"
          ? "141 91"
          : "151 66"
      }
      Z
    `;
  
    return (
      <g>
        <GarmentSleeves {...props} />
  
        {/* Continuous gown silhouette */}
  
        <FabricPanel
          {...props}
          path={gownPath}
          decorated={false}
        />
  
        {/* Embroidered bodice */}
  
        <path
          d={`
            ${neckline}
            Q246 116 236 139
            L231 181
            Q200 190 169 181
            L164 139
            Q154 116 ${
              design.neckline === "off-shoulder"
                ? "141 91"
                : "151 66"
            }
            Z
          `}
          fill={`url(#${props.patternId})`}
        />
  
        <path
          d={neckline}
          stroke="#C4A579"
          strokeWidth="1.5"
          fill="none"
        />
  
        {/* Tailoring seams */}
  
        <path
          d="M179 105Q175 150 184 181M221 105Q225 150 216 181"
          stroke="#000"
          strokeWidth="1"
          opacity="0.18"
          fill="none"
        />
  
        <path
          d="M169 181Q200 190 231 181"
          stroke="#C4A579"
          strokeWidth="1.8"
          fill="none"
        />
      </g>
    );
  }