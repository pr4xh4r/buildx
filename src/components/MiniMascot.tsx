import React, { useEffect, useRef } from 'react';
import { assetUrl } from '../utils/assetUrl';

const SKIN = '#eba170';
const INK = '#111111';
const HOODIE = '#232325';
const HOODIE_BACK = '#1b1b1d';
const PANT = '#2d2d30';
const PANT_BACK = '#202022';
const SHOE = '#262628';
const SHOE_BACK = '#1c1c1e';

function stepSpring(
  val: number,
  vel: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
): [number, number] {
  const force = -stiffness * (val - target) - damping * vel;
  const nextVel = vel + force * dt;
  return [val + nextVel * dt, nextVel];
}

/**
 * Exact Build x 16-pixel lime-green logo on his hoodie chest.
 */
const ChestLogoX: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => {
  const u = size / 5;
  return (
    <g transform={`translate(${x}, ${y})`} shapeRendering="crispEdges">
      <rect x={0} y={0} width={u} height={u} fill="#70e627" />
      <rect x={4 * u} y={0} width={u} height={u} fill="#70e627" />
      <rect x={0} y={u} width={u} height={u} fill="#70e627" />
      <rect x={u} y={u} width={u} height={u} fill="#70e627" />
      <rect x={3 * u} y={u} width={u} height={u} fill="#70e627" />
      <rect x={4 * u} y={u} width={u} height={u} fill="#70e627" />
      <rect x={u} y={2 * u} width={u} height={u} fill="#47c832" />
      <rect x={2 * u} y={2 * u} width={u} height={u} fill="#47c832" />
      <rect x={3 * u} y={2 * u} width={u} height={u} fill="#47c832" />
      <rect x={2 * u} y={3 * u} width={u} height={u} fill="#47c832" />
      <rect x={0} y={4 * u} width={u} height={u} fill="#1ea012" />
      <rect x={u} y={4 * u} width={u} height={u} fill="#1ea012" />
      <rect x={3 * u} y={4 * u} width={u} height={u} fill="#1ea012" />
      <rect x={4 * u} y={4 * u} width={u} height={u} fill="#1ea012" />
      <rect x={0} y={5 * u} width={u} height={u} fill="#1ea012" />
      <rect x={4 * u} y={5 * u} width={u} height={u} fill="#1ea012" />
    </g>
  );
};

/**
 * High-likeness head sprite with real animated eye-blink lids.
 * Native head.webp aspect: 621 x 833. Positioned centered around neck (180, 290).
 */
const MascotHead: React.FC<{
  headRef: React.RefObject<SVGGElement | null>;
  blinkRef: React.RefObject<SVGGElement | null>;
}> = ({ headRef, blinkRef }) => (
  <g ref={headRef} transform="translate(180, 272)">
    <g transform="translate(-100, -258)">
      <image
        href={assetUrl('/mascot/head.webp')}
        x="0"
        y="0"
        width="200"
        height="268"
      />
      {/* Natural skin-matched eye blink lids aligned directly over glasses eyes */}
      <g ref={blinkRef} opacity="0">
        <rect x="75" y="135" width="30" height="15" rx="6" fill={SKIN} />
        <path
          d="M 76 143 Q 90 148 103 142"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="141" y="137" width="19" height="14" rx="5" fill={SKIN} />
        <path
          d="M 142 144 Q 150 148 158 143"
          stroke={INK}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </g>
  </g>
);

/**
 * Shared pullover hoodie torso with drawstrings, kangaroo pocket, and Build x green `x`.
 */
const HoodieTorso: React.FC = () => (
  <g>
    {/* Hoodie hood bunch resting behind collar */}
    <path
      d="M 110 278 C 98 262 104 240 132 246 L 228 248 C 254 248 258 268 246 286 Z"
      fill={HOODIE_BACK}
      stroke={INK}
      strokeWidth="9"
      strokeLinejoin="round"
    />
    {/* Main torso with natural shoulder width */}
    <path
      d="M 106 284 C 110 264 140 256 180 256 C 220 256 250 264 254 284 L 258 412 C 258 422 248 428 236 428 L 124 428 C 112 428 102 422 102 412 Z"
      fill={HOODIE}
      stroke={INK}
      strokeWidth="9"
      strokeLinejoin="round"
    />
    {/* Bottom ribbing seam */}
    <path d="M 112 408 Q 180 414 248 408" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
    {/* Subtle kangaroo pocket seam */}
    <path
      d="M 136 356 L 224 356 L 232 396 L 128 396 Z"
      fill="#1e1e20"
      stroke={INK}
      strokeWidth="4.5"
      strokeLinejoin="round"
      opacity="0.72"
    />
    {/* Collar opening + drawstrings */}
    <path
      d="M 148 264 Q 180 286 212 264"
      fill="#171719"
      stroke={INK}
      strokeWidth="6"
      strokeLinecap="round"
    />
    <circle cx="163" cy="284" r="3.5" fill="#9ca3af" />
    <circle cx="197" cy="284" r="3.5" fill="#9ca3af" />
    <path d="M 163 287 Q 160 310 162 328" stroke="#d4d4d8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    <path d="M 197 287 Q 200 310 198 326" stroke="#d4d4d8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    {/* Build x chest green pixel `x` */}
    <ChestLogoX x={169} y={306} size={23} />
  </g>
);

/**
 * Helper to trigger a natural blinking pattern on a blink <g> ref.
 */
function createBlinker(blinkRef: React.RefObject<SVGGElement | null>) {
  let nextBlinkAt = 2.4 + Math.random() * 2.5;
  let blinkTimer = 0;
  let doublePending = false;

  return (elapsed: number, dt: number) => {
    const el = blinkRef.current;
    if (!el) return;
    if (blinkTimer > 0) {
      blinkTimer -= dt;
      el.setAttribute('opacity', blinkTimer > 0 ? '1' : '0');
      if (blinkTimer <= 0 && doublePending) {
        doublePending = false;
        nextBlinkAt = elapsed + 0.14;
      }
    } else if (elapsed >= nextBlinkAt) {
      blinkTimer = 0.125;
      el.setAttribute('opacity', '1');
      doublePending = Math.random() < 0.22;
      nextBlinkAt = elapsed + 3.2 + Math.random() * 3.0;
    }
  };
}

/**
 * Mini-you mascot sitting on the corner of the `Submit an idea` button.
 * Real human limb physics:
 * - Articulated waving arm (shoulder -> elbow -> waving open palm!)
 * - Two dangling legs swinging/kicking alternately from the knees over the edge
 * - Natural eye blinks, subtle breathing, head tilt toward wave, and parabolic jump
 */
export const SittingMascot: React.FC = React.memo(() => {
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const blinkRef = useRef<SVGGElement | null>(null);
  const waveShoulderRef = useRef<SVGGElement | null>(null);
  const waveElbowRef = useRef<SVGGElement | null>(null);
  const waveHandRef = useRef<SVGGElement | null>(null);
  const leftKneeRef = useRef<SVGGElement | null>(null);
  const rightKneeRef = useRef<SVGGElement | null>(null);
  const bubbleRef = useRef<HTMLSpanElement | null>(null);
  const triggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setWaveArm = (shoulderDeg: number, elbowDeg: number, wristDeg: number) => {
      waveShoulderRef.current?.setAttribute('transform', `translate(232, 294) rotate(${shoulderDeg.toFixed(1)})`);
      waveElbowRef.current?.setAttribute('transform', `translate(0, 56) rotate(${elbowDeg.toFixed(1)})`);
      waveHandRef.current?.setAttribute('transform', `translate(0, 54) rotate(${wristDeg.toFixed(1)})`);
    };

    if (prefersReduced) {
      setWaveArm(-66, -104, 0);
      if (bubbleRef.current) bubbleRef.current.dataset.show = 'true';
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    let elapsed = 0;
    const updateBlink = createBlinker(blinkRef);

    // Real jump & squash/stretch state
    let y = 0;
    let vy = 0;
    let scaleY = 1;
    let scaleVy = 0;
    let anticipateTimer = 0;

    // Smooth wave arm raise blend (0 = relaxed resting arm, 1 = raised waving "hi!")
    let isWaving = true;
    let waveBlend = 0;
    let waveUntil = 2.8;
    let nextWaveAt = 6.2;
    let wavePhase = 0;

    const setBubble = (show: boolean) => {
      if (bubbleRef.current) bubbleRef.current.dataset.show = show ? 'true' : 'false';
    };

    const startWave = (dur = 2.3) => {
      isWaving = true;
      waveUntil = elapsed + dur;
      nextWaveAt = elapsed + dur + 3.8 + Math.random() * 2.2;
    };

    triggerRef.current = () => {
      startWave(2.5);
      if (y === 0 && anticipateTimer <= 0) {
        anticipateTimer = 0.07;
        scaleY = 0.89;
        scaleVy = 0;
      } else {
        vy = -210;
        scaleY = 1.1;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && !document.hidden && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(el);

    const onVisibility = () => {
      if (!document.hidden && isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      updateBlink(elapsed, dt);

      // Wave scheduling
      if (isWaving && elapsed >= waveUntil) isWaving = false;
      else if (!isWaving && elapsed >= nextWaveAt) startWave(2.3);

      // Smooth human shoulder lift/drop transition
      const targetBlend = isWaving ? 1 : 0;
      waveBlend += (targetBlend - waveBlend) * Math.min(1, dt * 8.5);
      setBubble(waveBlend > 0.65);

      if (waveBlend > 0.02) {
        wavePhase += dt * 11.5;
      }

      // Articulated wave arm: elbow extends cleanly out to the right away from his face,
      // forearm rises vertically beside his glasses, and palm waves gently side to side!
      const wristWave = Math.sin(wavePhase) * 20 * waveBlend;
      const elbowWave = Math.sin(wavePhase - 0.55) * 11 * waveBlend;
      const shoulderDeg = -10 * (1 - waveBlend) + (-66 + Math.sin(wavePhase * 0.5) * 2.5) * waveBlend;
      const elbowDeg = 18 * (1 - waveBlend) + (-104 + elbowWave) * waveBlend;
      setWaveArm(shoulderDeg, elbowDeg, wristWave);

      // Gentle human seated lower-leg kick off the rounded button corner
      const kickBoost = y < -2 ? 2.1 : isWaving ? 1.25 : 1.0;
      const lkDeg = -14 + Math.sin(elapsed * 2.3 * kickBoost) * 10 * (y < -2 ? 1.4 : 1);
      const rkDeg = 6 + Math.sin(elapsed * 2.3 * kickBoost + 2.6) * 11 * (y < -2 ? 1.4 : 1);
      leftKneeRef.current?.setAttribute('transform', `translate(268, 412) rotate(${lkDeg.toFixed(1)})`);
      rightKneeRef.current?.setAttribute('transform', `translate(242, 420) rotate(${rkDeg.toFixed(1)})`);

      // Subtle head tilt toward his wave & calm breathing bob
      const headRot = Math.sin(elapsed * 1.4) * 2.2 + 5.0 * waveBlend + Math.sin(wavePhase * 0.5) * 2.2 * waveBlend;
      const headY = Math.sin(elapsed * 2.2) * 2.8;
      headRef.current?.setAttribute('transform', `translate(174, ${(270 + headY).toFixed(1)}) rotate(${headRot.toFixed(1)})`);

      // Parabolic gravity jump + spring squash/stretch
      if (anticipateTimer > 0) {
        anticipateTimer -= dt;
        if (anticipateTimer <= 0) {
          vy = -220;
          scaleY = 1.11;
          scaleVy = 0;
        }
      } else if (y < 0 || vy !== 0) {
        vy += 920 * dt;
        y += vy * dt;
        const airTarget = 1 + Math.min(0.1, Math.abs(vy) / 2400);
        [scaleY, scaleVy] = stepSpring(scaleY, scaleVy, airTarget, 180, 16, dt);
        if (y >= 0) {
          y = 0;
          const impact = Math.min(0.15, Math.abs(vy) / 1500);
          vy = 0;
          scaleY = 1 - impact;
          scaleVy = impact * 6;
        }
      } else {
        const breath = 1 + Math.sin(elapsed * 2.2) * 0.014;
        [scaleY, scaleVy] = stepSpring(scaleY, scaleVy, breath, 210, 15, dt);
      }

      const scaleX = 1 / Math.sqrt(Math.max(0.78, scaleY));
      el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      triggerRef.current = null;
    };
  }, []);

  const onInteract = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    triggerRef.current?.();
  };

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label="Make Build x mascot wave and jump"
      onClick={onInteract}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') triggerRef.current?.();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onInteract(e);
      }}
      className="pointer-events-auto select-none cursor-pointer absolute -top-[55px] -right-[18px] sm:-top-[60px] sm:-right-[20px] z-20 block h-[72px] sm:h-[78px] w-auto touch-manipulation"
    >
      {/* Clean floating "hi!" speech pill tucked cleanly above his waving hand */}
      <span
        ref={bubbleRef}
        data-show="false"
        aria-hidden="true"
        className="mascot-hi-bubble pointer-events-none absolute -top-2 right-0 px-2 py-0.5 rounded-lg bg-[var(--bx-surface-elevated)] border border-[var(--bx-border-strong)] text-[10px] font-bold leading-none text-[var(--bx-text)] shadow-sm whitespace-nowrap"
      >
        hi!
      </span>

      <span ref={rootRef} className="block h-full w-auto origin-bottom will-change-transform">
        <svg viewBox="0 0 420 560" className="h-full w-auto block mascot-sticker-shadow overflow-visible">
          {/* Subtle contact shadow right where his butt/thighs rest on the button edge */}
          <ellipse cx="182" cy="432" rx="72" ry="9" fill="rgba(0,0,0,0.13)" />

          {/* Back (far) dangling lower leg swinging off the button corner */}
          <g ref={leftKneeRef} transform="translate(268, 412) rotate(-14)">
            <rect x="-17" y="-8" width="34" height="72" rx="15" fill="#1e1e20" stroke={INK} strokeWidth="8.5" />
            <path
              d="M -18 54 L 16 54 C 31 54 42 62 42 74 C 42 79 38 82 31 82 L -17 82 C -23 82 -24 75 -22 66 Z"
              fill="#1b1b1d"
              stroke={INK}
              strokeWidth="8.5"
              strokeLinejoin="round"
            />
            <path d="M -16 74 L 36 74" stroke="#d4d4d8" strokeWidth="5.2" strokeLinecap="round" />
            <path d="M 19 60 C 29 60 35 65 36 72 L 19 72 Z" fill="#e5e7eb" />
          </g>

          {/* Back (far) horizontal thigh stretching forward to right */}
          <path
            d="M 152 386 L 266 390 C 282 391 286 410 278 422 C 272 430 258 432 246 431 L 154 426 C 142 425 140 390 152 386 Z"
            fill={PANT_BACK}
            stroke={INK}
            strokeWidth="8.5"
            strokeLinejoin="round"
          />

          {/* Front (near) dangling lower leg bent cleanly 90deg off the button right corner */}
          <g ref={rightKneeRef} transform="translate(242, 420) rotate(6)">
            <rect x="-18" y="-8" width="36" height="78" rx="16" fill={PANT} stroke={INK} strokeWidth="8.5" />
            <path
              d="M -19 60 L 17 60 C 33 60 45 68 45 81 C 45 86 40 89 33 89 L -18 89 C -24 89 -26 82 -23 72 Z"
              fill={SHOE}
              stroke={INK}
              strokeWidth="8.5"
              strokeLinejoin="round"
            />
            <path d="M -17 81 L 39 81" stroke="#e5e7eb" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 20 66 C 31 66 38 71 39 79 L 20 79 Z" fill="#f4f4f5" />
          </g>

          {/* Front (near) horizontal thigh resting squarely ON top edge of button */}
          <path
            d="M 118 392 L 242 396 C 258 397 264 414 256 428 C 250 436 238 438 224 438 L 130 436 C 114 436 108 424 110 408 C 111 399 114 392 118 392 Z"
            fill={PANT}
            stroke={INK}
            strokeWidth="8.5"
            strokeLinejoin="round"
          />
          <circle cx="242" cy="417" r="17" fill={PANT} />

          {/* Resting left arm bent gently onto thigh */}
          <g transform="translate(116, 292) rotate(-2)">
            <rect x="-17" y="-8" width="34" height="72" rx="15" fill={HOODIE_BACK} stroke={INK} strokeWidth="8.5" />
          </g>

          {/* Hoodie torso leaning slightly relaxed */}
          <g transform="translate(166, 396) rotate(4) translate(-166, -396)">
            <path
              d="M 104 276 C 92 260 98 238 128 244 L 216 246 C 240 246 244 266 232 284 Z"
              fill={HOODIE_BACK}
              stroke={INK}
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <path
              d="M 100 282 C 106 262 136 254 174 254 C 210 254 236 262 242 282 L 246 392 C 246 404 234 412 220 412 L 118 412 C 104 412 96 404 96 392 Z"
              fill={HOODIE}
              stroke={INK}
              strokeWidth="9"
              strokeLinejoin="round"
            />
            <path d="M 106 394 Q 170 400 236 394" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
            <path d="M 142 262 Q 174 282 204 262" fill="#171719" stroke={INK} strokeWidth="6" strokeLinecap="round" />
            <circle cx="158" cy="282" r="3.5" fill="#9ca3af" />
            <circle cx="192" cy="282" r="3.5" fill="#9ca3af" />
            <path d="M 158 285 Q 156 308 158 326" stroke="#d4d4d8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M 192 285 Q 194 308 192 324" stroke="#d4d4d8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <ChestLogoX x={164} y={304} size={23} />
          </g>

          {/* Left forearm resting comfortably on top of his thigh */}
          <g transform="translate(122, 378) rotate(-76)">
            <rect x="-15" y="-6" width="30" height="62" rx="13" fill={HOODIE} stroke={INK} strokeWidth="8.5" />
            <ellipse cx="2" cy="58" rx="16" ry="12" fill={SKIN} stroke={INK} strokeWidth="7" />
          </g>

          {/* Articulated waving right arm extending cleanly right of his face */}
          <g ref={waveShoulderRef} transform="translate(232, 294) rotate(-66)">
            <rect x="-18" y="-12" width="36" height="76" rx="16" fill={HOODIE} stroke={INK} strokeWidth="9" />
            <g ref={waveElbowRef} transform="translate(0, 56) rotate(-104)">
              <rect x="-17" y="-10" width="34" height="68" rx="15" fill={HOODIE} stroke={INK} strokeWidth="9" />
              <rect x="-13" y="-18" width="26" height="22" rx="8" fill={HOODIE} />
              <g ref={waveHandRef} transform="translate(0, 54)">
                <path
                  d="M -13 0 C -17 4 -22 10 -20 15 C -18 19 -13 17 -11 15 L -11 26 C -11 31 -5 32 -4 26 L -3 19 L -3 31 C -3 36 3 36 4 31 L 5 19 L 6 29 C 7 34 13 33 13 28 L 13 16 C 14 20 20 20 20 15 L 18 4 C 17 -3 11 -5 5 -3 Z"
                  fill={SKIN}
                  stroke={INK}
                  strokeWidth="6.2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>

          {/* High-likeness head matching the user's real face + natural blinks */}
          <MascotHead headRef={headRef} blinkRef={blinkRef} />
        </svg>
      </span>
    </span>
  );
});

SittingMascot.displayName = 'SittingMascot';

/**
 * Mini-you mascot walking along the top border line of the footer.
 * Full articulated human rig:
 * - High-likeness face + blinking eyes + head bob/nod
 * - Opposite-swinging arms with elbow bend (and friendly pause wave!)
 * - 2-bone legs with backward knee bend, heel-toe sneaker roll, grounded hip dip
 * - Dynamic soft ground shadow that shrinks smoothly during jumps
 */
export const FooterWalker: React.FC = React.memo(() => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const walkerRef = useRef<HTMLButtonElement | null>(null);
  const shadowRef = useRef<HTMLSpanElement | null>(null);
  const headRef = useRef<SVGGElement | null>(null);
  const blinkRef = useRef<SVGGElement | null>(null);
  const backArmRef = useRef<SVGGElement | null>(null);
  const backForearmRef = useRef<SVGGElement | null>(null);
  const frontArmRef = useRef<SVGGElement | null>(null);
  const frontForearmRef = useRef<SVGGElement | null>(null);
  const backHipRef = useRef<SVGGElement | null>(null);
  const backKneeRef = useRef<SVGGElement | null>(null);
  const backFootRef = useRef<SVGGElement | null>(null);
  const frontHipRef = useRef<SVGGElement | null>(null);
  const frontKneeRef = useRef<SVGGElement | null>(null);
  const frontFootRef = useRef<SVGGElement | null>(null);
  const triggerJumpRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const walker = walkerRef.current;
    if (!track || !walker) return;

    const setLegPose = (
      hip: SVGGElement | null,
      knee: SVGGElement | null,
      foot: SVGGElement | null,
      hipDeg: number,
      kneeDeg: number,
      footDeg: number
    ) => {
      hip?.setAttribute('transform', `rotate(${hipDeg.toFixed(1)})`);
      knee?.setAttribute('transform', `translate(0, 62) rotate(${kneeDeg.toFixed(1)})`);
      foot?.setAttribute('transform', `translate(0, 56) rotate(${footDeg.toFixed(1)})`);
    };

    const setArmPose = (
      shoulder: SVGGElement | null,
      forearm: SVGGElement | null,
      sX: number,
      sDeg: number,
      eDeg: number
    ) => {
      shoulder?.setAttribute('transform', `translate(${sX}, 296) rotate(${sDeg.toFixed(1)})`);
      forearm?.setAttribute('transform', `translate(0, 52) rotate(${eDeg.toFixed(1)})`);
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      walker.style.transform = 'translate3d(16px, 0, 0)';
      setArmPose(backArmRef.current, backForearmRef.current, 108, 6, -8);
      setArmPose(frontArmRef.current, frontForearmRef.current, 246, -4, -8);
      setLegPose(backHipRef.current, backKneeRef.current, backFootRef.current, 0, 0, 0);
      setLegPose(frontHipRef.current, frontKneeRef.current, frontFootRef.current, 0, 0, 0);
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();
    const updateBlink = createBlinker(blinkRef);

    let minX = 12;
    let maxX = 240;
    const updateBounds = () => {
      const tw = track.clientWidth;
      const ww = walker.clientWidth || 44;
      minX = 12;
      maxX = Math.max(minX + 40, tw - ww - 12);
    };
    updateBounds();

    const ro = new ResizeObserver(updateBounds);
    ro.observe(track);

    let x = minX + 12;
    let vx = 0;
    let y = 0;
    let vy = 0;
    let scaleY = 1;
    let scaleVy = 0;
    let dir: 1 | -1 = 1;
    let targetDir: 1 | -1 = 1;
    let pauseTimer = 0.8;
    let pauseWavePhase = 0;
    let stridePhase = 0;
    let elapsed = 0;
    let lastStepHalf = 0;
    let facing = 1;
    let lean = 0;
    let strideAmp = 0;
    let airTuck = 0;
    let waveBlend = 0;

    const CRUISE_SPEED = 62; // px/sec calm human stroll
    const ACCEL = 105;
    const BRAKE_DIST = 68;

    triggerJumpRef.current = () => {
      if (y === 0) {
        vy = -245;
        scaleY = 1.12;
        scaleVy = 0;
      } else {
        vy = -190;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible && !document.hidden && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    const onVisibility = () => {
      if (!document.hidden && isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      const dt = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      updateBlink(elapsed, dt);

      // 1. Horizontal locomotion with real acceleration, braking & pause wave
      if (pauseTimer > 0) {
        pauseTimer -= dt;
        if (Math.abs(vx) < 2) vx = 0;
        else vx *= Math.pow(0.05, dt);
        if (pauseTimer <= 0) dir = targetDir;
      } else {
        const distToEnd = dir === 1 ? maxX - x : x - minX;
        const desiredSpeed =
          distToEnd < BRAKE_DIST
            ? Math.max(0, CRUISE_SPEED * (distToEnd / BRAKE_DIST))
            : CRUISE_SPEED;
        const desiredVx = dir * desiredSpeed;
        const diff = desiredVx - vx;
        const maxDelta = ACCEL * dt;
        vx += Math.max(-maxDelta, Math.min(maxDelta, diff));

        if (distToEnd <= 2) {
          x = dir === 1 ? maxX : minX;
          vx = 0;
          targetDir = dir === 1 ? -1 : 1;
          pauseTimer = 2.0 + Math.random() * 1.1;
          pauseWavePhase = 0;
        }
      }

      x = Math.max(minX, Math.min(maxX, x + vx * dt));

      facing += (dir - facing) * Math.min(1, dt * 10);
      const facingScaleX = Math.abs(facing) < 0.14 ? (facing >= 0 ? 0.14 : -0.14) : facing;

      const speedNorm = Math.min(1, Math.abs(vx) / CRUISE_SPEED);
      strideAmp += ((y < -4 ? 0 : speedNorm) - strideAmp) * Math.min(1, dt * 10);

      // Friendly brief wave while pausing at edges!
      const shouldWave = pauseTimer > 0.35 && pauseTimer < 1.8 && y === 0;
      waveBlend += ((shouldWave ? 1 : 0) - waveBlend) * Math.min(1, dt * 8);
      if (waveBlend > 0.02) pauseWavePhase += dt * 11;

      let walkBob = 0;
      let walkTilt = 0;
      if (y === 0 && speedNorm > 0.02) {
        stridePhase += dt * (4.2 + speedNorm * 6.0);
        // True geometric hip dip: when thigh swings wide (angle θ), vertical reach shrinks
        // by L*(1 - cos θ). Dipping down proportionally keeps the planted sole flush on the line!
        const hipRad = Math.abs(Math.sin(stridePhase)) * (32 * Math.PI / 180) * strideAmp;
        walkBob = (1 - Math.cos(hipRad)) * 13;
        walkTilt = Math.sin(stridePhase) * 2.0 * speedNorm;

        const stepHalf = Math.floor(stridePhase / Math.PI);
        if (stepHalf !== lastStepHalf) {
          lastStepHalf = stepHalf;
          scaleY = 1 - 0.036 * speedNorm;
          scaleVy = 0.28 * speedNorm;
        }
      }

      const targetTuck = y < -3 ? 1 : 0;
      airTuck += (targetTuck - airTuck) * Math.min(1, dt * 14);

      // 2. Articulated 2-bone legs (positive hip = backward left, negative hip = forward right)
      const fPhase = stridePhase;
      const bPhase = stridePhase + Math.PI;

      const fHip = -Math.sin(fPhase) * 32 * strideAmp - 22 * airTuck;
      const fKnee = Math.max(0, Math.cos(fPhase)) * 42 * strideAmp + 46 * airTuck;
      const fFoot = Math.sin(fPhase - 0.6) * 14 * strideAmp - fHip * 0.42 - fKnee * 0.55 + 10 * airTuck;

      const bHip = -Math.sin(bPhase) * 32 * strideAmp - 8 * airTuck;
      const bKnee = Math.max(0, Math.cos(bPhase)) * 42 * strideAmp + 32 * airTuck;
      const bFoot = Math.sin(bPhase - 0.6) * 14 * strideAmp - bHip * 0.42 - bKnee * 0.55 + 14 * airTuck;

      setLegPose(backHipRef.current, backKneeRef.current, backFootRef.current, bHip, bKnee, bFoot);
      setLegPose(frontHipRef.current, frontKneeRef.current, frontFootRef.current, fHip, fKnee, fFoot);

      // 3. TRUE opposite human arm swing!
      // Front leg FORWARD (-32° right) -> front arm swings gently BACKWARD (+18° left)
      // so it stays natural without blocking the chest `x` logo; back arm swings FORWARD (-32° right).
      const rawFrontArm = Math.sin(fPhase);
      const fArmWalkS = (rawFrontArm > 0 ? rawFrontArm * 18 : rawFrontArm * 32) * strideAmp - 22 * airTuck;
      const fArmWalkE = -Math.max(0, -fArmWalkS) * 0.72 - 10;

      const bArmWalkS = -Math.sin(fPhase) * 32 * strideAmp - 16 * airTuck;
      const bArmWalkE = -Math.max(0, -bArmWalkS) * 0.72 - 10;

      setArmPose(backArmRef.current, backForearmRef.current, 108, bArmWalkS, bArmWalkE);

      const fArmWaveS = -66;
      const fArmWaveE = -104 + Math.sin(pauseWavePhase) * 18;
      setArmPose(
        frontArmRef.current,
        frontForearmRef.current,
        246,
        fArmWalkS * (1 - waveBlend) + fArmWaveS * waveBlend,
        fArmWalkE * (1 - waveBlend) + fArmWaveE * waveBlend
      );

      // 4. Independent head breathing bob & subtle nod during walk/pause
      const headY = Math.sin(elapsed * 2.4) * (speedNorm < 0.1 ? 3.5 : 1.6) + Math.abs(Math.sin(stridePhase)) * 2.6 * speedNorm;
      const headRot = Math.sin(elapsed * 1.3) * 2.0 + Math.sin(stridePhase) * 2.2 * speedNorm + waveBlend * 5.0;
      headRef.current?.setAttribute('transform', `translate(180, ${(272 + headY).toFixed(1)}) rotate(${headRot.toFixed(1)})`);

      // 5. Vertical gravity jump
      if (y < 0 || vy !== 0) {
        vy += 960 * dt;
        y += vy * dt;
        const airTarget = 1 + Math.min(0.09, Math.abs(vy) / 2400);
        [scaleY, scaleVy] = stepSpring(scaleY, scaleVy, airTarget, 180, 16, dt);
        if (y >= 0) {
          y = 0;
          const impact = Math.min(0.16, Math.abs(vy) / 1450);
          vy = 0;
          scaleY = 1 - impact;
          scaleVy = impact * 6;
        }
      } else {
        [scaleY, scaleVy] = stepSpring(scaleY, scaleVy, 1, 220, 15, dt);
      }

      const targetLean = (vx / CRUISE_SPEED) * 4.5 + walkTilt;
      lean += (targetLean - lean) * Math.min(1, dt * 10);
      const bodyScaleX = 1 / Math.sqrt(Math.max(0.78, scaleY));

      walker.style.transform = `translate3d(${x.toFixed(2)}px, ${(y + walkBob).toFixed(2)}px, 0) rotate(${lean.toFixed(2)}deg) scale(${(facingScaleX * bodyScaleX).toFixed(3)}, ${scaleY.toFixed(3)})`;

      // Dynamic ground shadow shrinking smoothly as he jumps up
      if (shadowRef.current) {
        const heightFactor = Math.max(0.32, 1 + y / 90);
        shadowRef.current.style.transform = `translate3d(${(x + 8).toFixed(1)}px, 2px, 0) scaleX(${heightFactor.toFixed(2)})`;
        shadowRef.current.style.opacity = (0.28 * heightFactor).toFixed(2);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      triggerJumpRef.current = null;
    };
  }, []);

  const renderLeg = (
    isBack: boolean,
    hipX: number,
    hipRef: React.RefObject<SVGGElement | null>,
    kneeRef: React.RefObject<SVGGElement | null>,
    footRef: React.RefObject<SVGGElement | null>
  ) => {
    const pantFill = isBack ? PANT_BACK : PANT;
    const shoeFill = isBack ? SHOE_BACK : SHOE;
    return (
      <g transform={`translate(${hipX}, 414)`}>
        <g ref={hipRef}>
          <rect x="-22" y="-6" width="44" height="74" rx="19" fill={pantFill} stroke={INK} strokeWidth="9" />
          <g ref={kneeRef} transform="translate(0, 62)">
            <rect x="-20" y="-8" width="40" height="68" rx="16" fill={pantFill} stroke={INK} strokeWidth="9" />
            <rect x="-15" y="-18" width="30" height="24" rx="8" fill={pantFill} />
            <g ref={footRef} transform="translate(0, 56)">
              <path
                d="M -21 -5 L 15 -5 C 32 -5 49 6 51 20 C 51 25 46 28 39 28 L -20 28 C -26 28 -28 22 -26 14 Z"
                fill={shoeFill}
                stroke={INK}
                strokeWidth="8.5"
                strokeLinejoin="round"
              />
              <path d="M -21 20 L 45 20" stroke="#e5e7eb" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M 24 3 C 36 3 44 8 46 17 L 24 17 Z" fill="#f4f4f5" />
            </g>
          </g>
        </g>
      </g>
    );
  };

  const renderArm = (
    isBack: boolean,
    sX: number,
    shoulderRef: React.RefObject<SVGGElement | null>,
    forearmRef: React.RefObject<SVGGElement | null>
  ) => {
    const sleeve = isBack ? HOODIE_BACK : HOODIE;
    return (
      <g ref={shoulderRef} transform={`translate(${sX}, 296)`}>
        <rect x="-16" y="-10" width="32" height="68" rx="14" fill={sleeve} stroke={INK} strokeWidth="8.5" />
        <g ref={forearmRef} transform="translate(0, 52)">
          <rect x="-15" y="-8" width="30" height="58" rx="13" fill={sleeve} stroke={INK} strokeWidth="8.5" />
          <rect x="-11" y="-16" width="22" height="20" rx="7" fill={sleeve} />
          {/* Smooth rounded cartoon hand silhouette (looks natural while walking AND waving!) */}
          <path
            d="M -12 46 C -15 49 -19 54 -17 58 C -15 61 -11 60 -10 58 L -10 66 C -10 70 -5 70 -4 66 L -3 61 L -3 70 C -3 74 3 74 3 70 L 4 61 L 5 69 C 6 73 11 72 11 68 L 11 58 C 12 62 17 62 17 58 L 15 49 C 14 43 9 41 4 43 Z"
            fill={SKIN}
            stroke={INK}
            strokeWidth="6"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 -top-[62px] sm:-top-[70px] h-[64px] sm:h-[72px] overflow-visible z-20"
    >
      <div ref={trackRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full relative">
        {/* Soft dynamic ground contact shadow */}
        <span
          ref={shadowRef}
          className="absolute bottom-0 left-0 w-7 h-1.5 rounded-full bg-black dark:bg-white/40 opacity-25 blur-[1.5px] pointer-events-none will-change-transform"
        />

        <button
          ref={walkerRef}
          type="button"
          tabIndex={-1}
          onClick={() => triggerJumpRef.current?.()}
          className="pointer-events-auto cursor-pointer absolute bottom-0 left-0 h-full w-auto origin-bottom will-change-transform touch-manipulation"
        >
          <svg
            viewBox="0 0 360 564"
            className="h-full w-auto block mascot-sticker-shadow overflow-visible"
          >
            {/* Back arm + back leg behind torso */}
            {renderArm(true, 108, backArmRef, backForearmRef)}
            {renderLeg(true, 152, backHipRef, backKneeRef, backFootRef)}
            {/* Front leg */}
            {renderLeg(false, 210, frontHipRef, frontKneeRef, frontFootRef)}
            {/* Hoodie torso with drawstrings & green x */}
            <HoodieTorso />
            {/* Front swinging arm */}
            {renderArm(false, 246, frontArmRef, frontForearmRef)}
            {/* High-likeness head with natural eye blinks */}
            <MascotHead headRef={headRef} blinkRef={blinkRef} />
          </svg>
        </button>
      </div>
    </div>
  );
});

FooterWalker.displayName = 'FooterWalker';
