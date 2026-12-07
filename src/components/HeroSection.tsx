import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SweetTapeLogo } from './SweetTapeLogo';
import { TapeRoll3D } from './TapeRoll3D';
import { PeelTape } from './PeelTape';
import { IMAGES, TAPE_PRODUCTS } from '../data/tapes';
import { computeParabolicArc, remapClamped } from '../utils/sliderMath';

const HERO_TAPE = TAPE_PRODUCTS.find((t) => t.id === 'opp-quiet') || TAPE_PRODUCTS[5];

const HERO_HEADLINE_TOP = 'STICK';
const HERO_HEADLINE_BOTTOM = 'BY YOU';
const MANIFESTO_WORDS =
  'DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTES FIXES. WE ALWAYS STICK BY YOU.'.split(
    ' '
  );

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyNoteRef = useRef<HTMLDivElement>(null);

  const [scrollState, setScrollState] = useState({
    rollProgress: 0,
    unrollProgress: 0,
    manifestoProgress: 0,
    crosshairProgress: 0,
    noteCurl: 0,
    pointerRx: 0,
    pointerRy: 0,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const lemonY = useTransform(scrollYProgress, [0.12, 0.95], [52, -64]);
  const lemonRotate = useTransform(scrollYProgress, [0.12, 0.95], [-13, -6]);
  const giftY = useTransform(scrollYProgress, [0.18, 1], [72, -52]);
  const giftRotate = useTransform(scrollYProgress, [0.18, 1], [12, 5]);
  const cardboardY = useTransform(scrollYProgress, [0.08, 0.95], [40, -28]);

  // Unified RAF scroll + pointer choreography for 3D Hero Tape Roll descent, Sticky Note curl, & Manifesto reveal
  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;
    let velocitySmooth = 0;
    let pointerX = 0;
    let pointerY = 0;

    const update = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const total = Math.max(1, rect.height);
      const rawP = Math.max(0, Math.min(1, -rect.top / total));

      // Compute scroll speed for organic sticky-note breeze curl (like sweet-tape.com initNote)
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      const targetVel = Math.min(1, dy / 42);
      velocitySmooth += (targetVel - velocitySmooth) * 0.25;

      const rollProgress = remapClamped(rawP, 0.0, 0.62);
      const unrollProgress = remapClamped(rawP, 0.1, 0.56);
      const manifestoProgress = remapClamped(rawP, 0.16, 0.68);
      const crosshairProgress = remapClamped(rawP, 0.12, 0.42);

      // Sticky note curls gently with scroll velocity + pointer proximity
      let proximityCurl = 0;
      if (stickyNoteRef.current) {
        const nr = stickyNoteRef.current.getBoundingClientRect();
        const cx = nr.left + nr.width / 2;
        const cy = nr.top + nr.height / 2;
        const dist = Math.hypot(pointerX - cx, pointerY - cy);
        proximityCurl = Math.max(0, 1 - dist / 420);
      }

      setScrollState({
        rollProgress,
        unrollProgress,
        manifestoProgress,
        crosshairProgress,
        noteCurl: Math.min(1, velocitySmooth * 0.6 + proximityCurl * 0.75 + rawP * 0.22),
        pointerRx: ((pointerY / Math.max(1, window.innerHeight)) - 0.5) * -0.28,
        pointerRy: ((pointerX / Math.max(1, window.innerWidth)) - 0.5) * 0.36,
      });
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      schedule();
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Derived 3D hero roll kinematics (rolls down from horizon into green collage while unspooling vertical tape)
  const rollDescentPx = scrollState.rollProgress * 390;
  const rollShiftXPx = Math.sin(scrollState.rollProgress * Math.PI) * 28;
  const rollPitchRad = 0.24 + scrollState.rollProgress * 0.85 + scrollState.pointerRx;
  const rollYawRad = -0.34 + scrollState.rollProgress * 1.45 + scrollState.pointerRy;
  const rollSpinZRad = -0.1 + scrollState.rollProgress * 4.4;

  // Crosshair line stroke dashoffset (180 -> 0 as you scroll into lower hero)
  const vDash = 100 * (1 - scrollState.crosshairProgress);
  const hDash = 190 * (1 - scrollState.crosshairProgress);

  return (
    <section
      ref={sectionRef}
      className="hero-section relative w-full overflow-hidden bg-[#003900] crumpled-paper crumpled-paper-dark"
    >
      {/* UPPER HERO — Crumpled Lime Sky with Concave Arc Horizon */}
      <div className="relative bg-[#B6FE00] crumpled-paper pt-6 sm:pt-8 pb-24 sm:pb-28 lg:pb-32">
        {/* Top-left heritage kicker */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 flex items-start justify-between">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-start gap-2.5 text-[#003900] font-display font-black text-sm sm:text-base leading-[1.02] tracking-tight uppercase max-w-[185px]"
          >
            <span aria-hidden="true" className="flex flex-col gap-1 pt-1 shrink-0">
              <span className="w-1 h-1 rounded-full bg-[#003900]" />
              <span className="w-1 h-1 rounded-full bg-[#003900]" />
              <span className="w-1 h-1 rounded-full bg-[#003900]" />
              <span className="w-1 h-1 rounded-full bg-[#003900]" />
            </span>
            <span>
              STICK WITH YOU THROUGH
              <br />
              THREE GENERATIONS
            </span>
          </motion.p>
        </div>

        {/* Center Hero Lockup */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-4 pt-2 sm:pt-0 flex flex-col items-center text-center">
          {/* WE'RE [SWEET TAPE] HERE TO */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center gap-4 sm:gap-7 mb-0 sm:-mb-2"
          >
            <span className="font-display font-black text-xl sm:text-3xl text-[#003900] tracking-tight uppercase">
              WE&apos;RE
            </span>
            <SweetTapeLogo className="w-28 sm:w-40 md:w-44 h-auto drop-shadow-[0_10px_18px_rgba(0,57,0,0.18)]" />
            <span className="font-display font-black text-xl sm:text-3xl text-[#003900] tracking-tight uppercase">
              HERE TO
            </span>
          </motion.div>

          {/* Giant Arched Condensed H1: STICK BY YOU — Exact Parabolic `warped-text` Math + Masked Rise + Letter Poke */}
          <h1
            className="font-display font-black uppercase text-[#003900] leading-[0.82] tracking-[-0.025em] select-none"
            style={{ fontSize: 'clamp(4.9rem, 15.2vw, 14rem)' }}
          >
            <span className="sr-only">STICK BY YOU</span>
            <span aria-hidden="true" className="inline-flex items-end justify-center">
              {Array.from(HERO_HEADLINE_TOP).map((char, idx) => {
                const { dy, rotateDeg } = computeParabolicArc(idx, HERO_HEADLINE_TOP.length, 16, 6.5);
                return (
                  <span
                    key={`top-${idx}`}
                    className="inline-block overflow-hidden pt-[0.12em] -mt-[0.12em] px-[0.02em]"
                    style={{
                      transform: `translateY(${dy.toFixed(1)}px) rotate(${rotateDeg.toFixed(2)}deg)`,
                      transformOrigin: '50% 100%',
                    }}
                  >
                    <motion.span
                      initial={{ y: '125%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.78,
                        delay: 0.06 + idx * 0.048,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="poke-char inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:scale-y-110"
                      style={{ ['--poke-rot' as string]: `${idx % 2 === 0 ? 5 : -5}deg` }}
                    >
                      {char}
                    </motion.span>
                  </span>
                );
              })}
            </span>
            <span aria-hidden="true" className="flex items-end justify-center mt-1">
              {Array.from(HERO_HEADLINE_BOTTOM).map((char, idx) => {
                const { dy, rotateDeg } = computeParabolicArc(
                  idx,
                  HERO_HEADLINE_BOTTOM.length,
                  14,
                  5.5
                );
                return (
                  <span
                    key={`bot-${idx}`}
                    className="inline-block overflow-hidden pt-[0.12em] -mt-[0.12em] px-[0.015em]"
                    style={{
                      transform: `translateY(${dy.toFixed(1)}px) rotate(${rotateDeg.toFixed(2)}deg)`,
                      transformOrigin: '50% 100%',
                      width: char === ' ' ? '0.24em' : undefined,
                    }}
                  >
                    <motion.span
                      initial={{ y: '130%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.82,
                        delay: 0.22 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="poke-char inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:scale-y-110"
                      style={{ ['--poke-rot' as string]: `${idx % 2 === 0 ? -5 : 5}deg` }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </h1>
        </div>

        {/* Concave Curved Dark-Green Horizon Cut */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[135px] sm:h-[185px] lg:h-[210px] fill-[#003900] z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M0,220 L0,0 Q720,210 1440,0 L1440,220 Z" />
        </svg>

        {/* Scroll-Scrubbed Unspooling Clear Tape Trail Behind Descending 3D Hero Roll */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-1/2 -translate-x-1/2 z-10 pointer-events-none clear-tape-strip"
          style={{
            top: 'calc(100% - 90px)',
            width: '92px',
            height: `${Math.max(0, rollDescentPx + 45)}px`,
            opacity: Math.min(0.82, scrollState.rollProgress * 1.4),
          }}
        />

        {/* Center Real 3D PBR Hero Tape Roll — Descends & Rolls Smoothly Into Deep-Green Collage On Scroll */}
        <div
          className="relative z-30 mt-3 sm:mt-5 -mb-20 sm:-mb-24 flex justify-center pointer-events-none"
          style={{
            transform: `translate3d(${rollShiftXPx.toFixed(1)}px, ${rollDescentPx.toFixed(1)}px, 0)`,
            willChange: 'transform',
          }}
        >
          <div className="drop-shadow-[0_24px_38px_rgba(0,22,0,0.42)]">
            <TapeRoll3D
              tape={HERO_TAPE}
              size={296}
              rotX={rollPitchRad}
              rotY={rollYawRad}
              rotZ={rollSpinZRad}
              className="scale-[0.82] sm:scale-95 lg:scale-100"
            />
          </div>
        </div>
      </div>

      {/* LOWER HERO — Deep Forest Green Editorial Collage */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 pt-14 sm:pt-20 pb-28 sm:pb-44">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-start">
          {/* Left Column: Curling Sticky Note + Paperclip + Crosshair Note + Taped Lemon Watercolor */}
          <div className="lg:col-span-5 flex flex-col items-start pt-2 sm:pt-4">
            {/* Interactive Curling Yellow Sticky Note held by Peeling Masking Tape + Metallic Paperclip */}
            <div className="relative mb-10 sm:mb-12 ml-2 sm:ml-6">
              {/* Peeling Masking Tape holding top edge of Sticky Note */}
              <PeelTape
                finish="masking"
                mode="loop"
                loopDelayMs={600}
                className="w-28 sm:w-36 h-8 sm:h-9 -top-4 left-1/2 -translate-x-1/2 -rotate-3 z-20 !absolute"
              />

              {/* Bent Metallic Paperclip pinned on bottom-left edge */}
              <svg
                viewBox="0 0 64 110"
                className="absolute -left-5 -bottom-6 w-12 h-20 z-20 pointer-events-none drop-shadow-[0_6px_8px_rgba(0,0,0,0.42)] -rotate-12"
                aria-hidden="true"
              >
                <path
                  d="M22 86 L22 26 C22 12 44 12 44 26 L44 82 C44 98 16 98 16 80 L16 36 C16 26 34 26 34 36 L34 74"
                  fill="none"
                  stroke="#E5E9EC"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
                <path
                  d="M22 86 L22 26 C22 12 44 12 44 26 L44 82 C44 98 16 98 16 80 L16 36 C16 26 34 26 34 36 L34 74"
                  fill="none"
                  stroke="#8D99A4"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Sticky Note Body with live scroll-velocity + pointer corner curl */}
              <div
                ref={stickyNoteRef}
                className="relative w-56 sm:w-64 bg-[#FFF38A] text-[#003900] px-6 pt-7 pb-8 shadow-[0_18px_32px_rgba(0,0,0,0.34)] rotate-[3deg] transition-transform duration-150"
                style={{
                  transformOrigin: '50% 0%',
                  transform: `perspective(700px) rotate(3deg) rotateX(${(scrollState.noteCurl * 14).toFixed(1)}deg) skewX(${(scrollState.noteCurl * -2.2).toFixed(2)}deg)`,
                  borderBottomRightRadius: `${Math.round(14 + scrollState.noteCurl * 26)}px`,
                }}
              >
                {/* Curled paper corner shadow underside */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(135deg, transparent 48%, rgba(164, 146, 38, 0.36) 52%, rgba(255, 249, 178, 0.95) 100%)',
                    opacity: 0.4 + scrollState.noteCurl * 0.6,
                  }}
                />
                <p className="font-display font-black uppercase text-xs tracking-widest text-[#003900]/60 mb-1.5">
                  SINCE 1986 • MALAYSIA
                </p>
                <p className="font-hand text-xl sm:text-2xl leading-snug text-[#003900]">
                  note to self:
                  <br />
                  life gets messy—
                  <br />
                  keep a roll close!
                </p>
              </div>
            </div>

            {/* Lime hand-drawn crosshair with scroll-scrubbed stroke-dashoffset draw-in + handwritten note */}
            <div className="relative pl-6 pt-5 mb-10 sm:mb-14">
              <svg
                viewBox="0 0 180 95"
                className="absolute -top-2 left-0 w-44 h-24 pointer-events-none"
                aria-hidden="true"
              >
                <line
                  x1="20"
                  y1="0"
                  x2="24"
                  y2="92"
                  stroke="#B6FE00"
                  strokeWidth="1.6"
                  strokeDasharray="100"
                  strokeDashoffset={vDash}
                />
                <line
                  x1="0"
                  y1="22"
                  x2="176"
                  y2="6"
                  stroke="#B6FE00"
                  strokeWidth="1.6"
                  strokeDasharray="190"
                  strokeDashoffset={hDash}
                />
              </svg>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="font-hand text-[#B6FE00] text-xl sm:text-2xl leading-snug -rotate-3 max-w-[270px]"
              >
                we built for everyday moments.
                <br />
                not industrial—just real life.
              </motion.p>
            </div>

            {/* Taped Watercolor Art Print with Scroll-Scrubbed Peeling Masking Tape */}
            <motion.div
              style={{ y: lemonY, rotate: lemonRotate }}
              className="relative w-full max-w-[520px]"
            >
              {/* Two-layer physical peeling masking tape strip holding top right of artwork */}
              <PeelTape
                finish="masking"
                mode="scroll"
                maxPeelPct={42}
                className="!absolute -top-6 right-8 sm:right-14 w-44 sm:w-56 h-12 sm:h-14 rotate-[16deg] z-20"
              />
              <div className="bg-[#FAF7EE] p-3 sm:p-4 shadow-[0_28px_55px_rgba(0,0,0,0.45)]">
                <img
                  src={IMAGES.lemonWatercolor}
                  alt="Hand-painted watercolor illustration of yellow lemons taped to a dark green board"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Column: Taped Kraft Cardboard Manifesto + Pink Plaid Gift Box */}
          <div className="lg:col-span-7 relative flex flex-col items-end">
            <motion.div
              style={{ y: cardboardY }}
              className="relative w-full lg:w-[94%] kraft-cardboard shadow-[0_32px_64px_rgba(0,0,0,0.42)] px-8 sm:px-14 lg:px-16 py-12 sm:py-16 lg:py-20"
            >
              {/* Scroll-scrubbed vertical translucent clear tape unrolling smoothly down left seam */}
              <div
                aria-hidden="true"
                className="clear-tape-strip absolute -left-8 sm:-left-12 -top-6 bottom-[-18px] w-20 sm:w-28 z-20 pointer-events-none"
                style={{
                  clipPath: `inset(0% 0% ${((1 - scrollState.unrollProgress) * 100).toFixed(1)}% 0%)`,
                }}
              />

              {/* Top-right looping peel masking tape holding top edge of cardboard */}
              <PeelTape
                finish="masking"
                mode="loop"
                loopDelayMs={1800}
                className="!absolute -top-6 right-10 w-40 sm:w-52 h-11 -rotate-2 z-20"
              />

              {/* Scroll-scrubbed word-by-word ink reveal manifesto */}
              <h2
                className="font-display font-black uppercase leading-[0.88] tracking-[-0.015em] text-balance"
                style={{ fontSize: 'clamp(2.75rem, 6.2vw, 5.75rem)' }}
              >
                {MANIFESTO_WORDS.map((word, idx) => {
                  const threshold = idx / Math.max(1, MANIFESTO_WORDS.length - 1);
                  const localLit = remapClamped(
                    scrollState.manifestoProgress,
                    threshold * 0.65,
                    threshold * 0.65 + 0.28
                  );
                  return (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block mr-[0.22em] transition-colors duration-150"
                      style={{
                        color: localLit > 0.35 ? '#764809' : 'rgba(118, 72, 9, 0.3)',
                        transform: `translateY(${((1 - localLit) * 8).toFixed(1)}px)`,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </h2>
            </motion.div>

            {/* Overlapping Pink Plaid Gift Box at Bottom Right */}
            <motion.div
              style={{ y: giftY, rotate: giftRotate }}
              className="relative z-20 -mt-12 sm:-mt-20 mr-0 sm:mr-4 w-64 sm:w-80 lg:w-96 shadow-[0_26px_54px_rgba(0,0,0,0.45)] rounded-xl overflow-hidden"
            >
              <img
                src={IMAGES.giftBox}
                alt="Colorful pink plaid wrapped gift box tied with a white satin ribbon"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
