import type {
    GarmentProps,
    NecklineType,
    SleeveType,
  } from "@/types/couture";
  
  interface FabricPanelProps extends GarmentProps {
    path: string;
    decorated?: boolean;
    opacity?: number;
  }
  
  export function FabricPanel({
    design,
    patternId,
    gradientId,
    path,
    decorated = true,
    opacity = 1,
  }: FabricPanelProps) {
    return (
      <g opacity={opacity}>
        <path
          d={path}
          fill={design.color}
          stroke="#655448"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
  
        <path
          d={path}
          fill={`url(#${patternId}-texture)`}
        />
  
        {decorated && (
          <path
            d={path}
            fill={`url(#${patternId})`}
            opacity="0.85"
          />
        )}
  
        <path
          d={path}
          fill={`url(#${gradientId})`}
        />
      </g>
    );
  }
  
  export function getNeckline(
    neckline: NecklineType
  ): string {
    switch (neckline) {
      case "sweetheart":
        return "M151 66Q175 60 200 88Q225 60 249 66";
  
      case "square":
        return "M151 66H169V100H231V66H249";
  
      case "v-neck":
        return "M151 66L200 118L249 66";
  
      case "round":
        return "M151 66Q200 126 249 66";
  
      case "off-shoulder":
        return "M141 91Q200 115 259 91";
  
      default:
        return "M151 66Q200 110 249 66";
    }
  }
  
  export function getBodicePath(
    neckline: NecklineType,
    bottom = 181
  ): string {
    const neck = getNeckline(neckline);
  
    return `
      ${neck}
      Q246 116 236 139
      L231 ${bottom}
      Q200 ${bottom + 8} 169 ${bottom}
      L164 139
      Q154 116 ${
        neckline === "off-shoulder"
          ? "141 91"
          : "151 66"
      }
      Z
    `;
  }
  
  function getSleevePaths(
    sleeves: SleeveType,
    offShoulder: boolean
  ): string[] {
    if (sleeves === "sleeveless") {
      return [];
    }
  
    const length =
      sleeves === "short"
        ? 140
        : sleeves === "three-quarter"
          ? 220
          : 270;
  
    const leftEnd =
      sleeves === "short"
        ? 117
        : sleeves === "three-quarter"
          ? 101
          : 92;
  
    const start = offShoulder ? 91 : 66;
  
    return [
      `
        M151 ${start}
        Q130 ${start - 3} 123 ${start + 15}
        L${leftEnd} ${length}
        L${leftEnd + 27} ${length + 6}
        L164 133
        Z
      `,
      `
        M249 ${start}
        Q270 ${start - 3} 277 ${start + 15}
        L${400 - leftEnd} ${length}
        L${373 - leftEnd} ${length + 6}
        L236 133
        Z
      `,
    ];
  }
  
  export function GarmentSleeves(
    props: GarmentProps
  ) {
    const paths = getSleevePaths(
      props.design.sleeves,
      props.design.neckline === "off-shoulder"
    );
  
    return (
      <g>
        {paths.map((path, index) => (
          <FabricPanel
            key={index}
            {...props}
            path={path}
          />
        ))}
      </g>
    );
  }
  
  export function GarmentBodice({
    bottom = 181,
    ...props
  }: GarmentProps & { bottom?: number }) {
    return (
      <g>
        <FabricPanel
          {...props}
          path={getBodicePath(
            props.design.neckline,
            bottom
          )}
        />
  
        <path
          d={getNeckline(props.design.neckline)}
          stroke="#C4A579"
          strokeWidth="2"
          fill="none"
        />
      </g>
    );
  }
  
  export function DecorativeHem({
    width,
    y,
    minimal = false,
  }: {
    width: number;
    y: number;
    minimal?: boolean;
  }) {
    return (
      <g
        fill="none"
        stroke="#C4A579"
        opacity="0.9"
      >
        <path
          d={`
            M${200 - width} ${y}
            Q200 ${y + 28}
            ${200 + width} ${y}
          `}
          strokeWidth={minimal ? 1 : 3}
        />
  
        {!minimal && (
          <path
            d={`
              M${207 - width} ${y - 12}
              Q200 ${y + 15}
              ${193 + width} ${y - 12}
            `}
            strokeWidth="1.5"
          />
        )}
      </g>
    );
  }
  
  export function SkirtPleats({
    width,
    top = 215,
    bottom = 555,
  }: {
    width: number;
    top?: number;
    bottom?: number;
  }) {
    return (
      <g fill="none">
        {[-0.85, -0.55, -0.25, 0.25, 0.55, 0.85].map(
          (position) => (
            <g key={position}>
              <path
                d={`
                  M${200 + position * 29} ${top}
                  Q${200 + position * width * 0.4}
                  ${(top + bottom) / 2}
                  ${200 + position * width} ${bottom}
                `}
                stroke="#000"
                strokeWidth="1.4"
                opacity="0.17"
              />
  
              <path
                d={`
                  M${203 + position * 29} ${top}
                  Q${203 + position * width * 0.4}
                  ${(top + bottom) / 2}
                  ${203 + position * width} ${bottom}
                `}
                stroke="#fff"
                strokeWidth="1"
                opacity="0.09"
              />
            </g>
          )
        )}
      </g>
    );
  }