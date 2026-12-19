import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface SegmentedOption<T extends string> {
  id: T;
  label: React.ReactNode;
  count?: number;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md';
  mono?: boolean;
  className?: string;
}

/**
 * iOS-inspired single-line segmented control with a physical spring-gliding thumb.
 * Scrolls horizontally cleanly on ultra-narrow mobile screens so the thumb never misaligns.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = 'md',
  mono = false,
  className = '',
}: SegmentedControlProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Map<T, HTMLButtonElement>>(new Map());
  const [thumb, setThumb] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const activeEl = itemRefs.current.get(value);
    const trackEl = trackRef.current;
    if (!activeEl || !trackEl) return;
    setThumb({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [value]);

  useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(trackEl);
    return () => ro.disconnect();
  }, [measure]);

  const padClass = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs';

  return (
    <div
      ref={trackRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative ios-segmented inline-flex flex-nowrap items-center gap-0.5 max-w-full overflow-x-auto overscroll-x-contain ${className}`}
    >
      {/* Gliding active thumb */}
      <span
        aria-hidden="true"
        className={`ios-segmented-thumb pointer-events-none absolute top-1 bottom-1 left-0 ${
          thumb.ready ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          width: `${thumb.width}px`,
          transform: `translate3d(${thumb.left}px, 0, 0)`,
        }}
      />

      {options.map((opt) => {
        const isActive = opt.id === value;
        return (
          <button
            key={opt.id}
            ref={(el) => {
              if (el) itemRefs.current.set(opt.id, el);
              else itemRefs.current.delete(opt.id);
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 shrink-0 whitespace-nowrap ios-segmented-item ${padClass} ${
              mono ? 'font-mono' : ''
            } font-semibold tracking-tight cursor-pointer inline-flex items-center gap-1.5 ${
              isActive
                ? 'text-[var(--bx-text)]'
                : 'text-[var(--bx-muted)] hover:text-[var(--bx-text)]'
            }`}
          >
            <span>{opt.label}</span>
            {opt.count !== undefined && (
              <span className="text-[11px] font-medium opacity-55">{opt.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
