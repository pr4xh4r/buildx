import React, { useEffect, useRef, useState } from 'react';

interface PixelBlock {
  x: number;
  y: number;
  fill: string;
  ox: number;
  oy: number;
  delay: number;
}

// Exact 16 square blocks from public/logos/buildx.svg (viewBox 0 0 100 100, group offset 25,20)
const BLOCKS: PixelBlock[] = [
  { x: 0, y: 0, fill: '#70e627', ox: -14, oy: -12, delay: 0 },
  { x: 40, y: 0, fill: '#70e627', ox: 14, oy: -12, delay: 20 },
  { x: 0, y: 10, fill: '#70e627', ox: -12, oy: -6, delay: 34 },
  { x: 10, y: 10, fill: '#70e627', ox: -7, oy: -7, delay: 48 },
  { x: 30, y: 10, fill: '#70e627', ox: 7, oy: -7, delay: 62 },
  { x: 40, y: 10, fill: '#70e627', ox: 12, oy: -6, delay: 76 },
  { x: 10, y: 20, fill: '#47c832', ox: -6, oy: -2, delay: 88 },
  { x: 20, y: 20, fill: '#47c832', ox: 0, oy: -4, delay: 100 },
  { x: 30, y: 20, fill: '#47c832', ox: 6, oy: -2, delay: 112 },
  { x: 20, y: 30, fill: '#47c832', ox: 0, oy: 4, delay: 124 },
  { x: 0, y: 40, fill: '#1ea012', ox: -12, oy: 6, delay: 136 },
  { x: 10, y: 40, fill: '#1ea012', ox: -7, oy: 7, delay: 148 },
  { x: 30, y: 40, fill: '#1ea012', ox: 7, oy: 7, delay: 160 },
  { x: 40, y: 40, fill: '#1ea012', ox: 12, oy: 6, delay: 172 },
  { x: 0, y: 50, fill: '#1ea012', ox: -14, oy: 12, delay: 184 },
  { x: 40, y: 50, fill: '#1ea012', ox: 14, oy: 12, delay: 196 },
];

interface MagneticLogoXProps {
  className?: string;
  animateOnMount?: boolean;
}

/**
 * Interactive 16-pixel Build x logo that snaps together on load
 * and magnetically parts away on hover (desktop) or tap (mobile/tablet).
 */
export const MagneticLogoX: React.FC<MagneticLogoXProps> = React.memo(
  ({ className = '', animateOnMount = true }) => {
    const tapTimerRef = useRef<number | undefined>(undefined);
    const [assembled, setAssembled] = useState(!animateOnMount);
    const [spread, setSpread] = useState(false);

    useEffect(() => {
      if (!animateOnMount) return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setAssembled(true);
        return;
      }
      const raf = requestAnimationFrame(() => setAssembled(true));
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(tapTimerRef.current);
      };
    }, [animateOnMount]);

    const onEnter = (e: React.PointerEvent) => {
      if (e.pointerType === 'mouse') setSpread(true);
    };
    const onLeave = () => setSpread(false);
    const onDown = (e: React.PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      setSpread(true);
      window.clearTimeout(tapTimerRef.current);
      tapTimerRef.current = window.setTimeout(() => setSpread(false), 320);
    };

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        role="img"
        aria-label="x"
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onPointerDown={onDown}
        className={`inline-block cursor-pointer overflow-visible touch-manipulation ${className}`}
      >
        <g shapeRendering="crispEdges" transform="translate(25, 20)">
          {BLOCKS.map((b, i) => {
            const tx = !assembled ? b.ox * 1.1 : spread ? b.ox * 0.42 : 0;
            const ty = !assembled ? b.oy * 1.1 : spread ? b.oy * 0.42 : 0;
            return (
              <rect
                key={i}
                x={b.x}
                y={b.y}
                width="10"
                height="10"
                fill={b.fill}
                style={{
                  transform: `translate3d(${tx}px, ${ty}px, 0)`,
                  opacity: assembled ? 1 : 0,
                  willChange: spread || !assembled ? 'transform, opacity' : 'auto',
                  transition: spread
                    ? 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)'
                    : `transform 480ms cubic-bezier(0.16, 1.32, 0.36, 1) ${b.delay}ms, opacity 240ms ease ${b.delay}ms`,
                }}
              />
            );
          })}
        </g>
      </svg>
    );
  }
);

MagneticLogoX.displayName = 'MagneticLogoX';
