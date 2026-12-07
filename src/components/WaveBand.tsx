import React, { useEffect, useRef } from 'react';

const MARQUEE_TEXT =
  'WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD     ★     WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD     ★     WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD     ★     WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD     ★     ';

const WAVE_BADGE_SLOTS = [
  { baseT: 0.14, outer: '#FF6B35', core: '#FFFFFF', accent: '#FFB800' },
  { baseT: 0.39, outer: '#6CC6F0', core: '#FFFFFF', accent: '#0068A8' },
  { baseT: 0.64, outer: '#2B2B31', core: '#C9A276', accent: '#B6FE00' },
  { baseT: 0.89, outer: '#E54B3C', core: '#FFFFFF', accent: '#FFF2A6' },
];

/**
 * Evaluates a point (x, y) and tangent angle along the exact wave curve path:
 * M -120 120 Q 360 225 720 120 T 1560 120
 */
function sampleWaveCurve(t: number): { x: number; y: number; angleDeg: number } {
  const clamped = ((t % 1) + 1) % 1;
  // Two quadratic Bezier segments joined smoothly at (720, 120)
  if (clamped < 0.5) {
    const u = clamped * 2;
    const inv = 1 - u;
    const x = inv * inv * -120 + 2 * inv * u * 360 + u * u * 720;
    const y = inv * inv * 120 + 2 * inv * u * 225 + u * u * 120;
    const dx = 2 * inv * (360 - -120) + 2 * u * (720 - 360);
    const dy = 2 * inv * (225 - 120) + 2 * u * (120 - 225);
    return { x, y, angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI };
  }
  const u = (clamped - 0.5) * 2;
  const inv = 1 - u;
  // Reflected control point for T 1560 120 is (1080, 15)
  const x = inv * inv * 720 + 2 * inv * u * 1080 + u * u * 1560;
  const y = inv * inv * 120 + 2 * inv * u * 15 + u * u * 120;
  const dx = 2 * inv * (1080 - 720) + 2 * u * (1560 - 1080);
  const dy = 2 * inv * (15 - 120) + 2 * u * (120 - 15);
  return { x, y, angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI };
}

export const WaveBand: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const badgeRefs = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let isVisible = false;
    let offset = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let lastTime = performance.now();

    const onScroll = () => {
      const curY = window.scrollY;
      const dy = curY - lastScrollY;
      lastScrollY = curY;
      // Scrolling down accelerates forward, scrolling up gently pulls backward
      scrollBoost = Math.max(-2.6, Math.min(3.4, scrollBoost + dy * 0.018));
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      scrollBoost *= Math.pow(0.08, dt);
      const speed = 0.036 + scrollBoost * 0.055;
      offset = (offset + speed * dt + 1) % 1;

      if (textPathRef.current) {
        const pct = -(offset * 38);
        textPathRef.current.setAttribute('startOffset', `${pct.toFixed(2)}%`);
      }

      // Move & spin mini tape-roll badges along the exact wave spline
      WAVE_BADGE_SLOTS.forEach((slot, i) => {
        const g = badgeRefs.current[i];
        if (!g) return;
        const t = (slot.baseT - offset + 1) % 1;
        const pt = sampleWaveCurve(t);
        const spin = (offset * 720 + i * 75) % 360;
        g.setAttribute(
          'transform',
          `translate(${pt.x.toFixed(1)}, ${(pt.y - 58).toFixed(1)}) rotate(${(pt.angleDeg + spin).toFixed(1)})`
        );
      });

      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          lastTime = performance.now();
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(section);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="When life gets messy, something has to hold"
      className="wave-band relative z-20 -my-16 sm:-my-20 w-full overflow-hidden pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="w-full h-[135px] sm:h-[195px] lg:h-[235px] overflow-visible"
      >
        <defs>
          <path
            id="sweet-wave-text-path"
            d="M -180 134 Q 360 240 720 134 T 1620 134 T 2520 134"
            fill="none"
          />
        </defs>

        {/* Subtle drop shadow under curved tape ribbon */}
        <path
          d="M -120 128 Q 360 233 720 128 T 1560 128"
          fill="none"
          stroke="rgba(0, 20, 0, 0.28)"
          strokeWidth="136"
          strokeLinecap="round"
        />

        {/* Thick curved neon-lime tape ribbon */}
        <path
          d="M -120 120 Q 360 225 720 120 T 1560 120"
          fill="none"
          stroke="#B6FE00"
          strokeWidth="128"
          strokeLinecap="round"
        />

        {/* Subtle tactile highlight line along upper edge of ribbon */}
        <path
          d="M -120 72 Q 360 177 720 72 T 1560 72"
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="2.5"
        />

        {/* Smooth scroll-velocity-coupled curved marquee text */}
        <text
          fill="#003900"
          fontFamily="'Barlow Condensed', sans-serif"
          fontWeight="900"
          fontSize="74"
          letterSpacing="-1"
        >
          <textPath ref={textPathRef} href="#sweet-wave-text-path" startOffset="0%">
            {MARQUEE_TEXT}
          </textPath>
        </text>

        {/* Mini spinning SweetTape roll badges gliding along the exact curved wave */}
        {WAVE_BADGE_SLOTS.map((badge, idx) => {
          const initialPt = sampleWaveCurve(badge.baseT);
          return (
            <g
              key={`wave-badge-${idx}`}
              ref={(el) => {
                badgeRefs.current[idx] = el;
              }}
              transform={`translate(${initialPt.x.toFixed(1)}, ${(initialPt.y - 58).toFixed(1)})`}
            >
              <circle r="32" fill={badge.outer} stroke="#003900" strokeWidth="3.5" />
              <circle r="24" fill="none" stroke={badge.accent} strokeWidth="5" strokeDasharray="14 6" />
              <circle r="13" fill={badge.core} stroke="#003900" strokeWidth="2.5" />
            </g>
          );
        })}
      </svg>
    </section>
  );
};
