import React, { useEffect, useRef } from 'react';

/**
 * SweetTape signature tactile custom cursor arrow for fine-pointer desktop devices.
 * Smoothly follows pointer with subtle velocity tilt and morphs over buttons & drag arenas.
 */
export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = cursorRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let mode: 'default' | 'pointer' | 'grab' = 'default';
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        curX = targetX;
        curY = targetY;
        el.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const isGrab = Boolean(target?.closest('[data-cursor="grab"], .cursor-grab, .cursor-grabbing'));
      const isInteractive = Boolean(target?.closest('a, button, input, textarea, [role="button"]'));
      const nextMode = isGrab ? 'grab' : isInteractive ? 'pointer' : 'default';
      if (nextMode !== mode) {
        mode = nextMode;
        el.dataset.mode = mode;
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    const onDown = () => {
      el.dataset.pressed = 'true';
    };

    const onUp = () => {
      el.dataset.pressed = 'false';
    };

    const tick = () => {
      const ease = reduced ? 1 : 0.28;
      const vx = targetX - curX;
      curX += vx * ease;
      curY += (targetY - curY) * ease;
      const tilt = reduced ? 0 : Math.max(-14, Math.min(14, vx * 0.45));
      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${(7 + tilt).toFixed(1)}deg)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-mode="default"
      data-pressed="false"
      className="sweet-cursor fixed top-0 left-0 z-[9999] pointer-events-none opacity-0 hidden md:block transition-[opacity] duration-150"
      style={{
        width: 34,
        height: 38,
        marginLeft: -6,
        marginTop: -6,
        willChange: 'transform',
      }}
    >
      <svg viewBox="0 0 40 44" className="w-full h-full drop-shadow-[0_3px_5px_rgba(0,0,0,0.34)]">
        <path
          d="M5 4 L34 18.5 L20.5 22.8 L15.5 36.5 Z"
          fill="#B6FE00"
          stroke="#003900"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
