import React, { useId } from 'react';

/**
 * Crisp 16x16 pixel-art green sprout icon for the hero header.
 */
export const PixelSproutIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    shapeRendering="crispEdges"
    className={`select-none ${className}`}
  >
    {/* Stem */}
    <rect x="7" y="7" width="2" height="7" fill="#1ea012" />
    {/* Left leaf */}
    <rect x="3" y="5" width="4" height="2" fill="#47c832" />
    <rect x="2" y="4" width="3" height="2" fill="#70e627" />
    <rect x="4" y="7" width="3" height="1" fill="#1ea012" />
    {/* Right leaf */}
    <rect x="9" y="4" width="4" height="2" fill="#47c832" />
    <rect x="11" y="3" width="3" height="2" fill="#70e627" />
    <rect x="9" y="6" width="3" height="1" fill="#1ea012" />
    {/* Ground pixel */}
    <rect x="5" y="14" width="6" height="1" fill="#1ea012" opacity="0.55" />
  </svg>
);

const MOSAIC_COLS = 16;
const CELL = 16;
const PATTERN_W = MOSAIC_COLS * CELL; // 256
const PATTERN_H = 64; // 4 rows x 16px

// Sparse-to-dense stepped pixel mosaic (from top row y=0 down to solid bottom row y=48)
const ROW_0_SOLID = [2, 6, 11, 14];
const ROW_0_SOFT = [0, 4, 9, 13];
const ROW_1_SOLID = [0, 2, 3, 6, 8, 10, 11, 14, 15];
const ROW_1_SOFT = [1, 5, 7, 12];
const ROW_2_SOLID = [0, 1, 2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 15];
const ROW_2_SOFT = [4, 9, 14];

/**
 * Repeatable square-pixel mosaic bridge between nature artwork and `--bx-bg`.
 * `edge="bottom"` sits at the bottom of a hero banner (solid `--bx-bg` at bottom).
 * `edge="top"` sits at the top of a footer banner (solid `--bx-bg` at top).
 */
export const PixelMosaicEdge: React.FC<{
  edge: 'top' | 'bottom';
  className?: string;
}> = React.memo(({ edge, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const patternId = `bx-mosaic-${edge}-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none block w-full h-16 ${
        edge === 'top' ? '-scale-y-100' : ''
      } ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width={PATTERN_W}
          height={PATTERN_H}
          patternUnits="userSpaceOnUse"
        >
          {/* Row 0: sparse top pixels */}
          {ROW_0_SOFT.map((col) => (
            <rect
              key={`r0s-${col}`}
              x={col * CELL}
              y={0}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              fillOpacity={0.45}
              shapeRendering="crispEdges"
            />
          ))}
          {ROW_0_SOLID.map((col) => (
            <rect
              key={`r0-${col}`}
              x={col * CELL}
              y={0}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              shapeRendering="crispEdges"
            />
          ))}

          {/* Row 1: mid-sparse pixels */}
          {ROW_1_SOFT.map((col) => (
            <rect
              key={`r1s-${col}`}
              x={col * CELL}
              y={CELL}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              fillOpacity={0.62}
              shapeRendering="crispEdges"
            />
          ))}
          {ROW_1_SOLID.map((col) => (
            <rect
              key={`r1-${col}`}
              x={col * CELL}
              y={CELL}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              shapeRendering="crispEdges"
            />
          ))}

          {/* Row 2: dense pixels */}
          {ROW_2_SOFT.map((col) => (
            <rect
              key={`r2s-${col}`}
              x={col * CELL}
              y={CELL * 2}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              fillOpacity={0.78}
              shapeRendering="crispEdges"
            />
          ))}
          {ROW_2_SOLID.map((col) => (
            <rect
              key={`r2-${col}`}
              x={col * CELL}
              y={CELL * 2}
              width={CELL}
              height={CELL}
              fill="var(--bx-bg)"
              shapeRendering="crispEdges"
            />
          ))}

          {/* Row 3: solid flush join with page background */}
          <rect
            x={0}
            y={CELL * 3}
            width={PATTERN_W}
            height={CELL}
            fill="var(--bx-bg)"
            shapeRendering="crispEdges"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
});

PixelMosaicEdge.displayName = 'PixelMosaicEdge';
