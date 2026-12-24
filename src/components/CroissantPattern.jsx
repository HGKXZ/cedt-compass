import React from "react";
import { getTokens } from "./tokens";

// Position and rotation of each croissant inside one 180x180 tile.
const PLACEMENTS = [
  "translate(14 18) rotate(-18 24 18)",
  "translate(108 8) rotate(24 24 18)",
  "translate(58 72) rotate(160 24 18)",
  "translate(4 126) rotate(40 24 18)",
  "translate(114 120) rotate(-32 24 18)",
];

export default function CroissantPattern({ theme }) {
  const tokens = getTokens(theme);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
      style={{ opacity: 0.08 }}
    >
      <defs>
        <pattern id="croissants" width="180" height="180" patternUnits="userSpaceOnUse">
          {PLACEMENTS.map((transform) => (
            <g key={transform} transform={transform}>
              <path
                d="M16 5Q24 -1 32 5Q43 4 43 15Q51 26 45 33Q38 34 34 28Q30 25 24 25Q18 25 14 28Q10 34 3 33Q-3 26 5 15Q5 4 16 5Z"
                fill={tokens.croissant}
              />
              <path
                d="M16 4L19 26M32 4L29 26M4 14L14 29M44 14L34 29"
                fill="none"
                stroke={tokens.page}
                strokeWidth="1.75"
              />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#croissants)" />
    </svg>
  );
}
