import type { GarmentProps } from "@/types/couture";

export default function GarmentPatterns({
  design,
  patternId,
  gradientId,
}: GarmentProps) {
  const velvet = design.fabric === "velvet";
  const glossy =
    design.fabric === "satin" ||
    design.fabric === "silk";

  const gold = "#C4A579";

  return (
    <defs>
      <linearGradient
        id={gradientId}
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%"
      >
        <stop
          offset="0%"
          stopColor="#000"
          stopOpacity={velvet ? 0.45 : 0.24}
        />
        <stop
          offset="24%"
          stopColor="#fff"
          stopOpacity={glossy ? 0.22 : 0.08}
        />
        <stop
          offset="43%"
          stopColor="#000"
          stopOpacity="0.12"
        />
        <stop
          offset="62%"
          stopColor="#fff"
          stopOpacity={glossy ? 0.32 : 0.12}
        />
        <stop
          offset="82%"
          stopColor="#000"
          stopOpacity="0.08"
        />
        <stop
          offset="100%"
          stopColor="#000"
          stopOpacity="0.28"
        />
      </linearGradient>

      <pattern
        id={`${patternId}-texture`}
        width="12"
        height="12"
        patternUnits="userSpaceOnUse"
      >
        {design.fabric === "brocade" ? (
          <path
            d="M6 0L12 6L6 12L0 6Z"
            fill="none"
            stroke={gold}
            strokeWidth="0.6"
            opacity="0.45"
          />
        ) : design.fabric === "lace" ? (
          <g
            fill="none"
            stroke="#fff"
            strokeWidth="0.6"
            opacity="0.4"
          >
            <circle cx="6" cy="6" r="4" />
            <path d="M0 0L12 12M12 0L0 12" />
          </g>
        ) : (
          <path
            d="M0 2H12M0 6H12M0 10H12"
            stroke="#fff"
            strokeWidth="0.35"
            opacity={
              design.fabric === "organza"
                ? 0.24
                : 0.06
            }
          />
        )}
      </pattern>

      <pattern
        id={patternId}
        width="36"
        height="44"
        patternUnits="userSpaceOnUse"
      >
        {design.embroidery === "zardozi" && (
          <g
            fill="none"
            stroke={gold}
            strokeWidth="1"
          >
            <path d="M18 4Q2 20 18 38Q34 20 18 4Z" />
            <path d="M18 9V33" />
            <path d="M10 16L18 23L26 16" />
            <path d="M10 24L18 31L26 24" />
            <circle cx="18" cy="19" r="4" />
            <circle cx="2" cy="2" r="1.5" />
          </g>
        )}

        {design.embroidery === "floral" && (
          <g
            fill="none"
            stroke={gold}
            strokeWidth="0.9"
          >
            {[0, 72, 144, 216, 288].map(
              (angle) => (
                <ellipse
                  key={angle}
                  cx="18"
                  cy="13"
                  rx="4"
                  ry="8"
                  transform={`rotate(${angle} 18 22)`}
                />
              )
            )}

            <circle cx="18" cy="22" r="3" />

            <path d="M18 30Q10 37 5 40" />
          </g>
        )}

        {design.embroidery === "sequins" && (
          <g fill={gold}>
            <circle cx="8" cy="8" r="2.5" />
            <circle cx="25" cy="18" r="2" />
            <circle cx="12" cy="34" r="2.5" />

            <g fill="#FAF9F7" opacity="0.8">
              <circle cx="7" cy="7" r="0.9" />
              <circle cx="24" cy="17" r="0.8" />
              <circle cx="11" cy="33" r="0.9" />
            </g>
          </g>
        )}

        {design.embroidery === "pearlwork" && (
          <g>
            {[
              [18, 10],
              [10, 20],
              [26, 20],
              [18, 30],
            ].map(([x, y], index) => (
              <g key={index}>
                <circle
                  cx={x}
                  cy={y}
                  r="2.8"
                  fill="#D8CDBA"
                />

                <circle
                  cx={x - 0.7}
                  cy={y - 0.7}
                  r="1.7"
                  fill="#FAF9F7"
                />
              </g>
            ))}
          </g>
        )}
      </pattern>
    </defs>
  );
}