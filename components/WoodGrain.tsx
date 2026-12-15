import React from 'react';

const RINGS = Array.from({ length: 11 }, (_, i) => ({
  halfWidth: 10 + i * 13,
  peak: 330 - i * 52,
}));

/** Flat line drawing of plain-sawn grain. Fills its nearest positioned parent. */
export default function WoodGrain({ offset = 0 }: { offset?: number }) {
  const centre = 90 + ((offset * 37) % 70);

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 480"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      fill="none"
      stroke="currentColor"
      strokeOpacity={0.14}
      strokeWidth={1}
    >
      {RINGS.map(({ halfWidth, peak }) => (
        <path
          key={halfWidth}
          vectorEffect="non-scaling-stroke"
          d={`M${centre - halfWidth} 480C${centre - halfWidth} ${peak + 130} ${centre - halfWidth * 0.6} ${peak} ${centre} ${peak}S${centre + halfWidth} ${peak + 130} ${centre + halfWidth} 480`}
        />
      ))}
    </svg>
  );
}
