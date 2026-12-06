import React from 'react';

export const CircuitTraceCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 140"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M40 0V28L64 52H118L142 76V140"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.16"
    />
    <path
      d="M78 0V18L102 42H154L180 68"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.12"
    />
    <path
      d="M116 0V14L136 34H180"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.1"
    />
    <circle cx="64" cy="52" r="2.5" fill="currentColor" opacity="0.22" />
    <circle cx="102" cy="42" r="2.5" fill="currentColor" opacity="0.18" />
  </svg>
);

export const DuotoneMagnifierIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <circle cx="10.5" cy="10.5" r="5.5" stroke="currentColor" strokeWidth="1.75" />
    <path d="M14.8 14.8L19.5 19.5" stroke="var(--bx-accent)" strokeWidth="2.2" strokeLinecap="square" />
  </svg>
);

export const DuotoneBoltIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M13 3L6 13H12L11 21L18 11H12L13 3Z" fill="currentColor" />
    <path d="M13 3L12 11H18L11 21L12 13" fill="#70e627" />
  </svg>
);

export const DuotoneCodeBoxIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path
      d="M9 7L4 12L9 17"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M15 7L20 12L15 17"
      stroke="#70e627"
      strokeWidth="1.9"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);
