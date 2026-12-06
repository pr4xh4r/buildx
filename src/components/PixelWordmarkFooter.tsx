import React, { useEffect, useRef } from 'react';

interface PixelCell {
  x: number;
  y: number;
  phase: number;
  spark: number;
  hoverEnergy: number;
}

/**
 * Animated blinking green pixel-matrix `Build x` wordmark footer,
 * synced with portfolio & build-x.
 */
export const PixelWordmarkFooter: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let isVisible = true;
    let cells: PixelCell[] = [];
    let cellSize = 8;
    let width = 0;
    let height = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    const getPalette = () => {
      const isDark = document.documentElement.classList.contains('dark');
      return {
        isDark,
        base: isDark ? [255, 255, 255, 0.065] : [14, 19, 14, 0.075],
        mid: isDark ? [30, 160, 18] : [21, 128, 36],
        bright: isDark ? [112, 230, 39] : [30, 160, 18],
        peak: isDark ? [168, 255, 102] : [71, 200, 50],
      };
    };

    let palette = getPalette();

    const buildWordmarkGrid = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(84, Math.min(240, Math.floor(width * 0.215)));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cellSize = Math.max(4, Math.min(7, Math.round(width / 160)));
      const gap = Math.max(1.0, cellSize * 0.18);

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

      for (let py = 0; py < height - cellSize + 1; py += cellSize) {
        for (let px = 0; px < width - cellSize + 1; px += cellSize) {
          const sx = Math.min(width - 1, Math.floor(px + cellSize * 0.5));
          const sy = Math.min(height - 1, Math.floor(py + cellSize * 0.5));
          const alpha = img[(sy * width + sx) * 4 + 3];
          if (alpha > 115) {
            nextCells.push({
              x: px + gap * 0.5,
              y: py + gap * 0.5,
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
      const t = nowMs * 0.001;
      const drawSize = Math.max(2, cellSize - Math.max(1.1, cellSize * 0.18));
      const hoverRadius = Math.max(75, width * 0.095);

      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];

        if (prefersReducedMotion) {
          const staticGreen = (i * 17) % 11 === 0;
          ctx.fillStyle = staticGreen
            ? `rgba(${palette.bright[0]}, ${palette.bright[1]}, ${palette.bright[2]}, 0.45)`
            : `rgba(${palette.base[0]}, ${palette.base[1]}, ${palette.base[2]}, ${palette.base[3]})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
          continue;
        }

        const speed = 1.6 + c.spark * 2.4;
        const blinkWave = Math.sin(t * speed + c.phase * 3.1 + c.spark * 6.283);
        const shimmer = blinkWave > 0.35 ? Math.pow((blinkWave - 0.35) / 0.65, 1.35) : 0;

        if (pointerActive) {
          const dx = c.x - pointerX;
          const dy = c.y - pointerY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < hoverRadius) {
            c.hoverEnergy = Math.max(c.hoverEnergy, 1 - dist / hoverRadius);
          }
        }
        c.hoverEnergy *= 0.92;

        const energy = Math.min(1, Math.max(shimmer * 0.92, c.hoverEnergy));

        if (energy < 0.04) {
          ctx.fillStyle = `rgba(${palette.base[0]}, ${palette.base[1]}, ${palette.base[2]}, ${palette.base[3]})`;
          ctx.fillRect(c.x, c.y, drawSize, drawSize);
        } else {
          let r = palette.mid[0];
          let g = palette.mid[1];
          let b = palette.mid[2];
          if (energy > 0.72) {
            const k = (energy - 0.72) / 0.28;
            r = Math.round(palette.bright[0] + (palette.peak[0] - palette.bright[0]) * k);
            g = Math.round(palette.bright[1] + (palette.peak[1] - palette.bright[1]) * k);
            b = Math.round(palette.bright[2] + (palette.peak[2] - palette.bright[2]) * k);
          } else if (energy > 0.3) {
            const k = (energy - 0.3) / 0.42;
            r = Math.round(palette.mid[0] + (palette.bright[0] - palette.mid[0]) * k);
            g = Math.round(palette.mid[1] + (palette.bright[1] - palette.mid[1]) * k);
            b = Math.round(palette.mid[2] + (palette.bright[2] - palette.mid[2]) * k);
          }

          const alpha = palette.isDark ? 0.14 + energy * 0.82 : 0.16 + energy * 0.72;
          const pop = drawSize * (0.86 + energy * 0.18);
          const offset = (drawSize - pop) * 0.5;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fillRect(c.x + offset, c.y + offset, pop, pop);
        }
      }
    };

    let lastFrameTime = 0;

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      if (now - lastFrameTime >= 32) {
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
      if (!rafId && isVisible) {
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

    const onResize = () => {
      buildWordmarkGrid();
      drawFrame(performance.now());
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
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

    window.addEventListener('resize', onResize, { passive: true });
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave);

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      visObserver.disconnect();
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="w-full border-t border-[var(--bx-border)] bg-[var(--bx-surface)] pt-3 pb-0 overflow-hidden text-center">
      <div
        ref={containerRef}
        aria-label="Build x"
        className="w-full overflow-hidden select-none flex justify-center items-end"
      >
        <canvas ref={canvasRef} className="block w-full h-auto" />
      </div>
    </div>
  );
};
