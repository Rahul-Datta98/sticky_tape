import React, { useEffect, useRef } from 'react';

export type TapeFinish = 'masking' | 'clear' | 'kraft' | 'black' | 'tissue';

interface PeelTapeProps {
  /** Tape finish visual style */
  finish?: TapeFinish;
  /** Mode: 'loop' periodically peels & re-sticks, 'scroll' peels on scroll, 'controlled' uses external peel 0..1 */
  mode?: 'loop' | 'scroll' | 'controlled';
  /** Controlled peel progress (0 = stuck flat, 1 = curled back) */
  peel?: number;
  /** Direction angle of the peel cut in degrees */
  peelDirDeg?: number;
  /** Maximum percentage of strip that peels back */
  maxPeelPct?: number;
  /** Delay for loop mode in ms */
  loopDelayMs?: number;
  className?: string;
}

const FINISH_CLASSES: Record<TapeFinish, string> = {
  masking: 'masking-tape-strip',
  clear: 'clear-tape-strip',
  kraft: 'kraft-tape-strip',
  black: 'black-cloth-tape-strip',
  tissue: 'tissue-tape-strip',
};

/**
 * Exact two-layer physical tape peel component modeled after sweet-tape.com's `.peel` / `.peel-face` / `.peel-flap`.
 * Driving `--peel` between 0 and 1 folds the top edge back over itself with a glossy specular underside.
 */
export const PeelTape: React.FC<PeelTapeProps> = ({
  finish = 'masking',
  mode = 'loop',
  peel = 0,
  peelDirDeg = 0,
  maxPeelPct = 34,
  loopDelayMs = 0,
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (mode === 'controlled') {
      el.style.setProperty('--peel', String(Math.max(0, Math.min(1, peel))));
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.setProperty('--peel', '0');
      return;
    }

    if (mode === 'scroll') {
      let rafId = 0;
      const updateScrollPeel = () => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        // Starts peeled (0.78) as it enters bottom of viewport, presses smoothly flat (0) as it crosses middle
        const t = Math.max(0, Math.min(1, (rect.top - vh * 0.28) / (vh * 0.55)));
        el.style.setProperty('--peel', (t * 0.82).toFixed(3));
      };
      const onScroll = () => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updateScrollPeel);
      };
      updateScrollPeel();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
      };
    }

    // Loop mode: gentle organic peel & stick-back cycle (like sweet-tape.com's data-peel="loop")
    let rafId = 0;
    let isVisible = false;
    const cycleMs = 4800;
    const startRef = performance.now() - loopDelayMs;

    const tick = (now: number) => {
      if (!isVisible) return;
      const elapsed = ((now - startRef) % cycleMs + cycleMs) % cycleMs;
      let p = 0;
      if (elapsed < 550) {
        const u = elapsed / 550;
        p = 1 - Math.pow(1 - u, 2.4);
      } else if (elapsed < 1400) {
        p = 1;
      } else if (elapsed < 2200) {
        const u = (elapsed - 1400) / 800;
        p = 1 - (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
      } else {
        p = 0;
      }
      el.style.setProperty('--peel', p.toFixed(3));
      rafId = requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { rootMargin: '15% 0px' }
    );
    obs.observe(el);

    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [mode, peel, loopDelayMs]);

  const finishClass = FINISH_CLASSES[finish];

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`peel-tape pointer-events-none select-none ${className}`}
      style={
        {
          '--peel': mode === 'controlled' ? peel : 0,
          '--peel-dir': `${peelDirDeg}deg`,
          '--peel-to': `${maxPeelPct}%`,
        } as React.CSSProperties
      }
    >
      {/* Flat stuck portion of the tape */}
      <span className={`peel-tape-face ${finishClass}`} />
      {/* Curled-over adhesive flap catching specular light */}
      <span className={`peel-tape-flap ${finishClass}`} />
    </div>
  );
};
