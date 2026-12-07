import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { SweetTapeLogo } from './SweetTapeLogo';
import { TapeRollGraphic } from './TapeRollGraphic';
import { SplitText } from './SplitTextLink';
import { TAPE_PRODUCTS } from '../data/tapes';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface PhysicsFooterProps {
  onNavigate: (route: AppRoute) => void;
}

const FOOTER_LINKS: Array<{ label: string; route: AppRoute }> = [
  { label: 'OUR FAMILY', route: '/products' },
  { label: 'ABOUT', route: '/about' },
  { label: 'NEWS', route: '/news' },
  { label: 'CONTACT', route: '/contact' },
];

const PHYSICS_ROLLS = [
  TAPE_PRODUCTS[2], // Stationery (Coral/Red)
  TAPE_PRODUCTS[3], // Cloth (Cobalt/Indigo)
  TAPE_PRODUCTS[0], // Masking (Orange/Yellow)
  TAPE_PRODUCTS[1], // Double-Sided (Sky Cyan)
];

interface SocialItem {
  id: string;
  label: string;
  href: string;
}

const SOCIAL_ITEMS: SocialItem[] = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/sweettapeofficial/' },
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/SweetTape.Official/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@sweettape_official' },
];

const SocialIcon: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9 fill-none stroke-[#003900] relative z-10" strokeWidth="2.1">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-[#003900] stroke-none" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[#003900] relative z-10">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-9 h-9 fill-[#003900] relative z-10">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
};

export const PhysicsFooter: React.FC<PhysicsFooterProps> = ({ onNavigate }) => {
  const arenaRef = useRef<HTMLDivElement>(null);
  const bodyElsRef = useRef<Array<HTMLElement | null>>([]);
  const hasSpawnedRef = useRef(false);
  const tossBodiesRef = useRef<(() => void) | null>(null);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let engine: Matter.Engine | null = null;
    let worldBodies: Array<{ body: Matter.Body; radius: number; index: number }> = [];

    const setupSimulation = () => {
      if (hasSpawnedRef.current) return;
      hasSpawnedRef.current = true;

      const width = arena.clientWidth || 1200;
      const height = arena.clientHeight || 330;
      const isCompact = width < 768;
      const rollRadius = isCompact ? 62 : 102;
      const socialRadius = isCompact ? 42 : 66;

      engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.25, scale: 0.001 },
      });
      const world = engine.world;

      const wallThick = 120;
      const floor = Matter.Bodies.rectangle(
        width / 2,
        height + wallThick / 2 - 6,
        width + 400,
        wallThick,
        {
          isStatic: true,
          restitution: 0.42,
        }
      );
      const leftWall = Matter.Bodies.rectangle(-wallThick / 2, height / 2, wallThick, height * 3, {
        isStatic: true,
      });
      const rightWall = Matter.Bodies.rectangle(
        width + wallThick / 2,
        height / 2,
        wallThick,
        height * 3,
        {
          isStatic: true,
        }
      );

      Matter.World.add(world, [floor, leftWall, rightWall]);

      worldBodies = [];

      // 4 SweetTape Roll Rigid Bodies
      const rollXPositions = [0.22, 0.41, 0.6, 0.79];
      PHYSICS_ROLLS.forEach((_, idx) => {
        const startX = width * rollXPositions[idx];
        const startY = prefersReduced ? height - rollRadius - 8 : -20 - idx * 35;
        const body = Matter.Bodies.circle(startX, startY, rollRadius, {
          restitution: 0.48,
          friction: 0.25,
          frictionAir: 0.012,
          density: 0.003,
          angle: (idx - 1.5) * 0.45,
        });
        worldBodies.push({ body, radius: rollRadius, index: idx });
        Matter.World.add(world, body);
      });

      // 3 Neon Lime Social Medallions
      const socialXPositions = [0.06, 0.69, 0.94];
      SOCIAL_ITEMS.forEach((_, idx) => {
        const startX = width * socialXPositions[idx];
        const startY = prefersReduced ? height - socialRadius - 10 : -75 - idx * 45;
        const body = Matter.Bodies.circle(startX, startY, socialRadius, {
          restitution: 0.56,
          friction: 0.18,
          frictionAir: 0.01,
          density: 0.0022,
          angle: (idx - 1) * 0.5,
        });
        worldBodies.push({ body, radius: socialRadius, index: PHYSICS_ROLLS.length + idx });
        Matter.World.add(world, body);
      });

      // Allow playful upward bounce toss on click of STICK BY YOU or double-click of arena
      tossBodiesRef.current = () => {
        worldBodies.forEach(({ body }, idx) => {
          Matter.Body.setVelocity(body, {
            x: (idx % 2 === 0 ? -1 : 1) * (2.8 + (idx % 3) * 1.4),
            y: -(9.5 + (idx % 4) * 1.8),
          });
          Matter.Body.setAngularVelocity(body, (idx % 2 === 0 ? 1 : -1) * 0.14);
        });
        soundEngine.playThud(0.8);
      };

      // Mouse/touch drag interaction inside physics arena
      const mouse = Matter.Mouse.create(arena);
      const wheelHandler = (mouse as unknown as { mousewheel?: EventListener }).mousewheel;
      if (wheelHandler) {
        arena.removeEventListener('wheel', wheelHandler);
        arena.removeEventListener('DOMMouseScroll', wheelHandler);
      }
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.24,
          render: { visible: false },
        },
      });
      Matter.World.add(world, mouseConstraint);

      // Play subtle thud on energetic bounce if audio is enabled
      Matter.Events.on(engine, 'collisionStart', (evt) => {
        if (!soundEngine.isEnabled()) return;
        const pair = evt.pairs[0];
        if (!pair) return;
        const speed = Math.hypot(
          pair.bodyA.velocity.x - pair.bodyB.velocity.x,
          pair.bodyA.velocity.y - pair.bodyB.velocity.y
        );
        if (speed > 4.2) {
          soundEngine.playThud(Math.min(1, speed / 14));
        }
      });

      // Sync Matter.js transforms straight to DOM elements without React re-renders
      let lastTime = performance.now();
      const step = (now: number) => {
        if (!engine) return;
        const dt = Math.min(16.667, now - lastTime);
        lastTime = now;
        Matter.Engine.update(engine, dt);

        worldBodies.forEach(({ body, radius, index }) => {
          const el = bodyElsRef.current[index];
          if (!el) return;
          const x = body.position.x - radius;
          const y = body.position.y - radius;
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${body.angle.toFixed(3)}rad)`;
          el.style.opacity = '1';
        });

        rafId = requestAnimationFrame(step);
      };

      if (prefersReduced) {
        for (let i = 0; i < 60; i++) {
          Matter.Engine.update(engine, 16.667);
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setupSimulation();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(arena);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      tossBodiesRef.current = null;
      if (engine) {
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
      }
      hasSpawnedRef.current = false;
    };
  }, []);

  return (
    <footer className="site-footer relative w-full bg-[#003900] crumpled-paper crumpled-paper-dark text-[#B6FE00] overflow-hidden pt-16 sm:pt-20 pb-5">
      {/* Curved Lime Top Overlap Dipping into Deep Green */}
      <svg
        viewBox="0 0 1440 110"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 w-full h-[48px] sm:h-[78px] fill-[#B6FE00] pointer-events-none z-10"
        aria-hidden="true"
      >
        <path d="M0,0 L1440,0 L1440,12 Q720,118 0,12 Z" />
      </svg>

      {/* Top 4-Column Footer Navigation */}
      <nav
        aria-label="Footer"
        className="relative z-20 max-w-[1380px] mx-auto px-6 sm:px-10 pt-5 pb-4"
      >
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-center">
          {FOOTER_LINKS.map((item) => (
            <li key={item.route} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPop(460);
                  onNavigate(item.route);
                }}
                className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase text-[#B6FE00] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B6FE00] rounded"
              >
                <SplitText text={item.label} />
              </button>
              <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#B6FE00]" />
            </li>
          ))}
        </ul>
      </nav>

      {/* Center Brand Lockup: Clickable to playfully toss/bounce the physics rolls! */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 -mb-10 sm:-mb-14 select-none">
        <button
          type="button"
          onClick={() => tossBodiesRef.current?.()}
          title="Bounce the rolls!"
          className="group flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B6FE00] rounded-2xl"
        >
          <SweetTapeLogo className="w-28 sm:w-40 h-auto mb-0.5 drop-shadow-[0_10px_22px_rgba(0,0,0,0.3)] group-hover:scale-105 transition-transform" />
          <h2
            className="font-display font-black uppercase text-[#B6FE00] leading-[0.83] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(4.4rem, 12.2vw, 11rem)' }}
          >
            <span className="block -rotate-2">STICK</span>
            <span className="block rotate-1">BY YOU</span>
          </h2>
        </button>
      </div>

      {/* Interactive Matter.js 2D Rigid-Body Physics Arena */}
      <div
        ref={arenaRef}
        data-cursor="grab"
        data-testid="footer-physics-arena"
        onDoubleClick={() => tossBodiesRef.current?.()}
        className="relative z-20 w-full h-[260px] sm:h-[325px] select-none cursor-grab active:cursor-grabbing touch-pan-y"
      >
        {/* 4 Physics-Driven Tape Rolls */}
        {PHYSICS_ROLLS.map((tape, idx) => (
          <div
            key={tape.id}
            ref={(el) => {
              bodyElsRef.current[idx] = el;
            }}
            style={{ opacity: 0, willChange: 'transform' }}
            className="absolute top-0 left-0 w-[124px] h-[124px] sm:w-[204px] sm:h-[204px] pointer-events-none"
          >
            <TapeRollGraphic tape={tape} size={204} className="w-full h-full" />
          </div>
        ))}

        {/* 3 Physics-Driven Neon Lime Social Circles (overflow-hidden clips crumpled-paper texture cleanly inside circle!) */}
        {SOCIAL_ITEMS.map((social, idx) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            draggable={false}
            onPointerDown={(e) => {
              pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
            }}
            onClick={(e) => {
              const down = pointerDownPosRef.current;
              if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) {
                e.preventDefault();
              }
            }}
            ref={(el) => {
              bodyElsRef.current[PHYSICS_ROLLS.length + idx] = el;
            }}
            style={{ opacity: 0, willChange: 'transform' }}
            className="absolute top-0 left-0 w-[84px] h-[84px] sm:w-[132px] sm:h-[132px] rounded-full overflow-hidden bg-[#B6FE00] crumpled-paper shadow-[0_14px_28px_rgba(0,0,0,0.34)] flex items-center justify-center hover:brightness-105 transition-[filter] focus-visible:outline-2 focus-visible:outline-white"
          >
            <SocialIcon id={social.id} />
          </a>
        ))}
      </div>

      {/* Bottom Legal Copyright Pill */}
      <div className="relative z-30 flex justify-center pt-2 px-4">
        <p className="px-4 py-1.5 rounded-md bg-[#002800]/90 text-[#B6FE00] text-xs sm:text-sm font-medium tracking-tight">
          Copyright © 2026. SB Tape Group Sdn Bhd
        </p>
      </div>
    </footer>
  );
};
