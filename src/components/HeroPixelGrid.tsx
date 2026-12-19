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

const COLS = 40;
const ROWS = 11;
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

interface RippleWave {
  originCol: number;
  originRow: number;
  maxRadius: number;
  startMs: number;
  speed: number; // cells per second
  soft: boolean;
  lastRing: number;
}

/**
 * Smooth, GPU-friendly animated contribution pixel grid for hero & page headers.
 * - Pauses CSS animations automatically when scrolled offscreen or tab is hidden.
 * - Uses a single batched rAF loop for expanding click/tap shockwaves (zero timer storm).
 * - Cursor trail runs only for fine mouse pointers; touch devices get crisp tap-to-ripple.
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

        const centerClear = dx < 0.36 && dy < 0.62;
        const edgeBoost = Math.pow(dx, 1.35);
        const score = h * 0.68 + edgeBoost * 0.42 - (centerClear ? 0.38 : 0);

        let level: 0 | 1 | 2 | 3 | 4 = 0;
        if (score > 0.94) level = 4;
        else if (score > 0.85) level = 3;
        else if (score > 0.74) level = 2;
        else if (score > 0.62) level = 1;

        out.push({
          col: c,
          row: r,
          x: c * STEP,
          y: r * STEP,
          level,
          waveDelay: (c * 0.16 + r * 0.24 + h * 1.4) % 5.6,
          // Keep shimmer count light for silky 60/120fps on phones and tablets
          isShimmer: level >= 3 || (level === 2 && h > 0.6),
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
    let isVisible = true;

    const syncPausedState = () => {
      wrapper.dataset.paused = !isVisible || document.hidden ? 'true' : 'false';
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        syncPausedState();
      },
      { threshold: 0.01 }
    );
    io.observe(host);
    document.addEventListener('visibilitychange', syncPausedState);
    syncPausedState();

    if (prefersReduced) {
      return () => {
        io.disconnect();
        document.removeEventListener('visibilitychange', syncPausedState);
      };
    }

    const activeFades = new Map<number, number>(); // cell idx -> expire timestamp (ms)
    const waves: RippleWave[] = [];
    let rafId = 0;
    let lastKey = -1;
    let cachedRect: DOMRect | null = null;

    const invalidateRect = () => {
      cachedRect = null;
    };

    const getSvgRect = () => {
      if (!cachedRect) cachedRect = svg.getBoundingClientRect();
      return cachedRect;
    };

    const ensureLoop = () => {
      if (!rafId && (waves.length > 0 || activeFades.size > 0)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const glowCell = (col: number, row: number, soft: boolean, durationMs: number, now: number) => {
      if (col < 0 || col >= COLS || row < 0 || row >= ROWS) return;
      const idx = row * COLS + col;
      const el = rectRefs.current[idx];
      if (!el) return;

      el.classList.remove('hero-contrib-glow', 'hero-contrib-glow-soft');
      el.classList.add(soft ? 'hero-contrib-glow-soft' : 'hero-contrib-glow');
      activeFades.set(idx, Math.max(activeFades.get(idx) ?? 0, now + durationMs));
    };

    const tick = (now: number) => {
      rafId = 0;

      // Advance active expanding ripple rings
      for (let w = waves.length - 1; w >= 0; w--) {
        const wave = waves[w];
        const radius = ((now - wave.startMs) / 1000) * wave.speed;
        const ring = Math.floor(radius);

        if (ring > wave.lastRing) {
          const prevRing = wave.lastRing;
          wave.lastRing = ring;

          const minR = Math.max(0, Math.floor(wave.originRow - radius - 1));
          const maxR = Math.min(ROWS - 1, Math.ceil(wave.originRow + radius + 1));
          const minC = Math.max(0, Math.floor(wave.originCol - radius - 1));
          const maxC = Math.min(COLS - 1, Math.ceil(wave.originCol + radius + 1));

          for (let r = minR; r <= maxR; r++) {
            for (let c = minC; c <= maxC; c++) {
              const dist = Math.hypot(c - wave.originCol, r - wave.originRow);
              if (dist > prevRing && dist <= radius && dist <= wave.maxRadius) {
                glowCell(c, r, wave.soft || dist > 2.6, 360, now);
              }
            }
          }
        }

        if (radius > wave.maxRadius + 1) {
          waves.splice(w, 1);
        }
      }

      // Clear expired cell glows
      activeFades.forEach((expireAt, idx) => {
        if (now >= expireAt) {
          const el = rectRefs.current[idx];
          el?.classList.remove('hero-contrib-glow', 'hero-contrib-glow-soft');
          activeFades.delete(idx);
        }
      });

      ensureLoop();
    };

    const emitRipple = (originCol: number, originRow: number, maxRadius: number, soft: boolean) => {
      if (!isVisible || document.hidden) return;
      waves.push({
        originCol,
        originRow,
        maxRadius,
        startMs: performance.now(),
        speed: soft ? 10 : 22,
        soft,
        lastRing: -1,
      });
      ensureLoop();
    };

    const pointerToCell = (clientX: number, clientY: number) => {
      const rect = getSvgRect();
      if (rect.width === 0 || rect.height === 0) return null;

      const scale = Math.max(rect.width / VIEW_W, rect.height / VIEW_H);
      const renderedW = VIEW_W * scale;
      const offsetX = (renderedW - rect.width) / 2;

      return {
        col: Math.floor((clientX - rect.left + offsetX) / scale / STEP),
        row: Math.floor((clientY - rect.top) / scale / STEP),
      };
    };

    const onPointerEnter = () => {
      cachedRect = svg.getBoundingClientRect();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !isVisible) return;
      const pos = pointerToCell(e.clientX, e.clientY);
      if (!pos) return;
      const key = pos.row * COLS + pos.col;
      if (key === lastKey) return;
      lastKey = key;

      const now = performance.now();
      glowCell(pos.col, pos.row, false, 520, now);
      glowCell(pos.col - 1, pos.row, true, 380, now);
      glowCell(pos.col + 1, pos.row, true, 380, now);
      glowCell(pos.col, pos.row - 1, true, 380, now);
      glowCell(pos.col, pos.row + 1, true, 380, now);
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="tab"]')) return;
      cachedRect = svg.getBoundingClientRect();
      const pos = pointerToCell(e.clientX, e.clientY);
      if (!pos) return;
      emitRipple(pos.col, pos.row, 10, false);
    };

    const onPointerLeave = () => {
      lastKey = -1;
      cachedRect = null;
    };

    const idleInterval = window.setInterval(() => {
      if (!isVisible || document.hidden) return;
      const side = Math.random() > 0.5 ? 1 : 0;
      const col = side === 0 ? Math.floor(Math.random() * 9) : COLS - 1 - Math.floor(Math.random() * 9);
      const row = 2 + Math.floor(Math.random() * (ROWS - 4));
      emitRipple(col, row, 4, true);
    }, 6800);

    host.addEventListener('pointerenter', onPointerEnter, { passive: true });
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerdown', onPointerDown, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('resize', invalidateRect, { passive: true });
    window.addEventListener('scroll', invalidateRect, { passive: true });

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', syncPausedState);
      window.clearInterval(idleInterval);
      if (rafId) cancelAnimationFrame(rafId);
      host.removeEventListener('pointerenter', onPointerEnter);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerdown', onPointerDown);
      host.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', invalidateRect);
      window.removeEventListener('scroll', invalidateRect);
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
