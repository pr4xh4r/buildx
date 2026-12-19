import type React from 'react';

const rectCache = new WeakMap<HTMLElement, DOMRect>();
const pending = new WeakMap<HTMLElement, number>();

/**
 * Mouse-only, rAF-throttled spotlight tracker using cached bounds
 * to avoid layout thrashing on 120Hz/240Hz displays and zero React re-renders.
 */
export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const clientX = e.clientX;
  const clientY = e.clientY;

  if (pending.has(el)) return;
  const id = requestAnimationFrame(() => {
    pending.delete(el);
    let rect = rectCache.get(el);
    if (!rect) {
      rect = el.getBoundingClientRect();
      rectCache.set(el, rect);
    }
    el.style.setProperty('--mx', `${(clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(clientY - rect.top).toFixed(1)}px`);
  });
  pending.set(el, id);
}

export function handleSpotlightEnter(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  rectCache.set(e.currentTarget, e.currentTarget.getBoundingClientRect());
}
