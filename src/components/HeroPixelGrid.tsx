import React, { useEffect, useMemo, useRef } from 'react';

interface GridCell {
  col: number;
  row: number;
  x: number;
  y: number;
  level: 0 | 1 | 2 | 3 | 4;
  waveDelay: number;
  isShimmer: boolean;
}

const COLS = 44;
const ROWS = 12;
const CELL = 14;
const GAP = 5;
const STEP = CELL + GAP;
const VIEW_W = COLS * STEP - GAP;
const VIEW_H = ROWS * STEP - GAP;

function hashCell(col: number, row: number): number {
  let n = col * 374761393 + row * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) / 4294967295;
}

/**
 * Animated GitHub-style contribution heatmap pixel grid for the hero backdrop.
 * Features a subtle CSS diagonal wave shimmer and zero-rerender interactive pointer glow.
 */
export const HeroPixelGrid: React.FC = React.memo(() => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rectRefs = useRef<(SVGRectElement | null)[]>([]);

  const cells = useMemo<GridCell[]>(() => {
    const out: GridCell[] = [];
    const midX = (COLS - 1) / 2;
    const midY = (ROWS - 1) * 0.48;

    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const dx = Math.abs(c - midX) / midX;
        const dy = Math.abs(r - midY) / (ROWS * 0.6);
        const h = hashCell(c, r);

        // Quieter pocket directly behind centered headline & buttons
        const centerClear = dx < 0.38 && dy < 0.62;
        const edgeBoost = Math.pow(dx, 1.35);
        const score = h * 0.68 + edgeBoost * 0.42 - (centerClear ? 0.38 : 0);

        let level: 0 | 1 | 2 | 3 | 4 = 0;
        if (score > 0.94) level = 4;
        else if (score > 0.85) level = 3;
        else if (score > 0.74) level = 2;
        else if (score > 0.61) level = 1;

        out.push({
          col: c,
          row: r,
          x: c * STEP,
          y: r * STEP,
          level,
          waveDelay: ((c * 0.14 + r * 0.22 + h * 1.4) % 5.5),
          isShimmer: level >= 2 || h > 0.86,
        });
      }
    }
    return out;
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const svg = svgRef.current;
    const host = wrapper?.parentElement;
    if (!wrapper || !svg || !host) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timers = new Map<number, number>();
    let lastKey = -1;

    const flashCell = (col: number, row: number, className: string, ms: number) => {
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return;
      const idx = row * COLS + col;
      const el = rectRefs.current[idx];
      if (!el) return;

      el.classList.remove('hero-contrib-glow', 'hero-contrib-glow-soft');
      el.classList.add(className);

      const prevTimer = timers.get(idx);
      if (prevTimer) window.clearTimeout(prevTimer);
      timers.set(
        idx,
        window.setTimeout(() => {
          el.classList.remove('hero-contrib-glow', 'hero-contrib-glow-soft');
          timers.delete(idx);
        }, ms)
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Mirror preserveAspectRatio="xMidYMin slice" mapping
      const scale = Math.max(rect.width / VIEW_W, rect.height / VIEW_H);
      const renderedW = VIEW_W * scale;
      const offsetX = (renderedW - rect.width) / 2;

      const svgX = (e.clientX - rect.left + offsetX) / scale;
      const svgY = (e.clientY - rect.top) / scale;
      const col = Math.floor(svgX / STEP);
      const row = Math.floor(svgY / STEP);
      const key = row * COLS + col;
      if (key === lastKey) return;
      lastKey = key;

      flashCell(col, row, 'hero-contrib-glow', 580);
      flashCell(col - 1, row, 'hero-contrib-glow-soft', 420);
      flashCell(col + 1, row, 'hero-contrib-glow-soft', 420);
      flashCell(col, row - 1, 'hero-contrib-glow-soft', 420);
      flashCell(col, row + 1, 'hero-contrib-glow-soft', 420);
    };

    const onPointerLeave = () => {
      lastKey = -1;
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);

    return () => {
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      timers.forEach((t) => window.clearTimeout(t));
      timers.clear();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden hero-contrib-mask"
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMin slice"
        className="w-full h-full block"
      >
        {cells.map((cell, idx) => (
          <rect
            key={`${cell.x}-${cell.y}`}
            ref={(el) => {
              rectRefs.current[idx] = el;
            }}
            x={cell.x}
            y={cell.y}
            width={CELL}
            height={CELL}
            rx={3}
            className={`hero-contrib-cell hero-contrib-l${cell.level}${
              cell.isShimmer ? ' hero-contrib-wave' : ''
            }`}
            style={
              cell.isShimmer
                ? { animationDelay: `${cell.waveDelay.toFixed(2)}s` }
                : undefined
            }
          />
        ))}
      </svg>
    </div>
  );
});

HeroPixelGrid.displayName = 'HeroPixelGrid';
