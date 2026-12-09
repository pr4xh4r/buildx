import React, { useEffect, useRef } from 'react';

interface PixelCell {
  x: number;
  y: number;
  phase: number;
  spark: number;
  hoverEnergy: number;
}

const ENERGY_BUCKETS = 14;
const FRAME_INTERVAL_MS = 42; // ~24fps keeps ambient shimmer smooth with minimal CPU

interface PaletteCache {
  baseStyle: string;
  bucketStyles: string[];
}

function buildPaletteCache(): PaletteCache {
  const isDark = document.documentElement.classList.contains('dark');
  const base = isDark ? [255, 255, 255, 0.14] : [255, 255, 255, 0.34];
  const mid = isDark ? [71, 200, 50] : [220, 255, 210];
  const bright = isDark ? [112, 230, 39] : [245, 255, 240];
  const peak = isDark ? [168, 255, 102] : [255, 255, 255];

  const bucketStyles: string[] = new Array(ENERGY_BUCKETS + 1);
  bucketStyles[0] = `rgba(${base[0]},${base[1]},${base[2]},${base[3]})`;

  for (let b = 1; b <= ENERGY_BUCKETS; b++) {
    const energy = b / ENERGY_BUCKETS;
    let r = mid[0];
    let g = mid[1];
    let bl = mid[2];

    if (energy > 0.72) {
      const k = (energy - 0.72) / 0.28;
      r = Math.round(bright[0] + (peak[0] - bright[0]) * k);
      g = Math.round(bright[1] + (peak[1] - bright[1]) * k);
      bl = Math.round(bright[2] + (peak[2] - bright[2]) * k);
    } else if (energy > 0.3) {
      const k = (energy - 0.3) / 0.42;
      r = Math.round(mid[0] + (bright[0] - mid[0]) * k);
      g = Math.round(mid[1] + (bright[1] - mid[1]) * k);
      bl = Math.round(mid[2] + (bright[2] - mid[2]) * k);
    }

    const alpha = isDark ? 0.22 + energy * 0.74 : 0.42 + energy * 0.52;
    bucketStyles[b] = `rgba(${r},${g},${bl},${alpha.toFixed(2)})`;
  }

  return {
    baseStyle: bucketStyles[0],
    bucketStyles,
  };
}

/**
 * Animated blinking green pixel-matrix `Build x` wordmark footer,
 * batched by quantized energy bucket to avoid per-cell fillStyle overhead.
 */
export const PixelWordmarkFooter: React.FC = React.memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let cells: PixelCell[] = [];
    let cellSize = 8;
    let drawSize = 6;
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;
    let hasHoverEnergy = false;
    let palette = buildPaletteCache();

    // Pre-allocated bucket arrays reused across frames to prevent GC pressure.
    const buckets: PixelCell[][] = Array.from({ length: ENERGY_BUCKETS + 1 }, () => []);

    const buildWordmarkGrid = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(300, Math.floor(rect.width));
      if (nextWidth === width && cells.length > 0) return;

      width = nextWidth;
      height = Math.max(84, Math.min(240, Math.floor(width * 0.215)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;

      cellSize = Math.max(5, Math.min(8, Math.round(width / 145)));
      const gap = Math.max(1, Math.round(cellSize * 0.18));
      drawSize = Math.max(2, cellSize - gap);

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return;

      const fontSize = Math.min(height * 1.0, width * 0.205);
      octx.clearRect(0, 0, width, height);
      octx.fillStyle = '#ffffff';
      octx.font = `700 ${fontSize.toFixed(1)}px "Pixelify Sans", monospace`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText('Build x', width / 2, height * 0.54);

      const img = octx.getImageData(0, 0, width, height).data;
      const nextCells: PixelCell[] = [];
      const halfGap = Math.round(gap * 0.5);

      for (let py = 0; py < height - cellSize + 1; py += cellSize) {
        const sy = Math.min(height - 1, Math.floor(py + cellSize * 0.5));
        const rowOffset = sy * width;
        for (let px = 0; px < width - cellSize + 1; px += cellSize) {
          const sx = Math.min(width - 1, Math.floor(px + cellSize * 0.5));
          if (img[(rowOffset + sx) * 4 + 3] > 115) {
            nextCells.push({
              x: px + halfGap,
              y: py + halfGap,
              phase: (px * 0.037 + py * 0.053) % (Math.PI * 2),
              spark: Math.random(),
              hoverEnergy: 0,
            });
          }
        }
      }

      cells = nextCells;
    };

    const drawFrame = (nowMs: number) => {
      ctx.clearRect(0, 0, width, height);

      if (prefersReducedMotion) {
        ctx.fillStyle = palette.baseStyle;
        for (let i = 0; i < cells.length; i++) {
          if ((i * 17) % 11 !== 0) {
            ctx.fillRect(cells[i].x, cells[i].y, drawSize, drawSize);
          }
        }
        ctx.fillStyle = palette.bucketStyles[Math.round(ENERGY_BUCKETS * 0.55)];
        for (let i = 0; i < cells.length; i += 11) {
          ctx.fillRect(cells[i].x, cells[i].y, drawSize, drawSize);
        }
        return;
      }

      const t = nowMs * 0.001;
      const hoverRadius = Math.max(75, width * 0.095);
      const hoverRadiusSq = hoverRadius * hoverRadius;
      const checkHover = pointerActive || hasHoverEnergy;
      let nextHasHoverEnergy = false;

      for (let b = 0; b <= ENERGY_BUCKETS; b++) {
        buckets[b].length = 0;
      }

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const speed = 1.6 + c.spark * 2.4;
        const blinkWave = Math.sin(t * speed + c.phase * 3.1 + c.spark * 6.283);
        let shimmer = 0;
        if (blinkWave > 0.35) {
          const norm = (blinkWave - 0.35) / 0.65;
          shimmer = norm * (0.65 + 0.35 * norm);
        }

        if (checkHover) {
          if (pointerActive) {
            const dx = c.x - pointerX;
            const dy = c.y - pointerY;
            if (
              dx > -hoverRadius &&
              dx < hoverRadius &&
              dy > -hoverRadius &&
              dy < hoverRadius
            ) {
              const distSq = dx * dx + dy * dy;
              if (distSq < hoverRadiusSq) {
                const hover = 1 - Math.sqrt(distSq) / hoverRadius;
                if (hover > c.hoverEnergy) c.hoverEnergy = hover;
              }
            }
          }
          c.hoverEnergy *= 0.9;
          if (c.hoverEnergy < 0.01) {
            c.hoverEnergy = 0;
          } else {
            nextHasHoverEnergy = true;
          }
        }

        const energy = Math.min(1, Math.max(shimmer * 0.92, c.hoverEnergy));
        const bucketIdx = energy < 0.04 ? 0 : Math.min(ENERGY_BUCKETS, Math.ceil(energy * ENERGY_BUCKETS));
        buckets[bucketIdx].push(c);
      }

      hasHoverEnergy = nextHasHoverEnergy;

      const baseBucket = buckets[0];
      if (baseBucket.length > 0) {
        ctx.fillStyle = palette.baseStyle;
        for (let i = 0; i < baseBucket.length; i++) {
          const c = baseBucket[i];
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
        }
      }

      for (let b = 1; b <= ENERGY_BUCKETS; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        const energy = b / ENERGY_BUCKETS;
        const pop = Math.round(drawSize * (0.86 + energy * 0.18));
        const offset = Math.round((drawSize - pop) * 0.5);
        ctx.fillStyle = palette.bucketStyles[b];
        for (let i = 0; i < list.length; i++) {
          const c = list[i];
          ctx.fillRect(c.x + offset, c.y + offset, pop, pop);
        }
      }
    };

    let lastFrameTime = 0;

    const tick = (now: number) => {
      if (!isVisible || !isPageVisible) {
        rafId = 0;
        return;
      }
      if (now - lastFrameTime >= FRAME_INTERVAL_MS) {
        lastFrameTime = now;
        drawFrame(now);
      }
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible && isPageVisible && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    let resizeTimer: number | undefined;
    const scheduleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const prevWidth = width;
        buildWordmarkGrid();
        if (width !== prevWidth) {
          drawFrame(performance.now());
        }
      }, 150);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => scheduleResize())
        : null;
    resizeObserver?.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && isVisible) {
        lastFrameTime = 0;
        startLoop();
      }
    };

    const themeObserver = new MutationObserver(() => {
      palette = buildPaletteCache();
      drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 }
    );
    visObserver.observe(container);

    let disposed = false;
    const init = () => {
      if (disposed) return;
      buildWordmarkGrid();
      drawFrame(performance.now());
      startLoop();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init);
    } else {
      init();
    }

    if (!resizeObserver) {
      window.addEventListener('resize', scheduleResize, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibilityChange);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      disposed = true;
      window.clearTimeout(resizeTimer);
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      visObserver.disconnect();
      resizeObserver?.disconnect();
      if (!resizeObserver) {
        window.removeEventListener('resize', scheduleResize);
      }
      document.removeEventListener('visibilitychange', onVisibilityChange);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="w-full pt-2 pb-0 overflow-hidden text-center">
      <div
        ref={containerRef}
        aria-label="Build x"
        className="w-full overflow-hidden select-none flex justify-center items-end"
      >
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>
    </div>
  );
});

PixelWordmarkFooter.displayName = 'PixelWordmarkFooter';
