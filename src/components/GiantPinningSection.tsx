import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES, TAPE_PRODUCTS } from '../data/tapes';
import { TapeRollGraphic } from './TapeRollGraphic';
import { PeelTape, type TapeFinish } from './PeelTape';
import { PokeText } from './PokeText';
import { computePinProgress, computeRollingDegrees, remapClamped } from '../utils/sliderMath';

const CHAPTERS: Array<{
  id: string;
  verb: string;
  noteLines: string[];
  photo: string;
  photoAlt: string;
  tape: (typeof TAPE_PRODUCTS)[number];
  tapeFinish: TapeFinish;
  focusCenter: number;
}> = [
  {
    id: 'create',
    verb: 'CREATE',
    noteLines: ['every masterpiece', 'starts held', 'in place.'],
    photo: IMAGES.createCraft,
    photoAlt: 'Creative hands painting watercolor flowers taped down with masking tape',
    tape: TAPE_PRODUCTS[0], // Masking
    tapeFinish: 'masking',
    focusCenter: 0.14,
  },
  {
    id: 'fix',
    verb: 'FIX',
    noteLines: ['the quick fix', 'that outlasts', 'the thing it fixed.'],
    photo: IMAGES.fixCloth,
    photoAlt: 'Hands reinforcing and bundling cables and wood with black cloth tape',
    tape: TAPE_PRODUCTS[3], // Cloth
    tapeFinish: 'black',
    focusCenter: 0.5,
  },
  {
    id: 'protect',
    verb: 'PROTECT',
    noteLines: ['from our hands', 'to theirs,', 'arriving whole.'],
    photo: IMAGES.protectPacking,
    photoAlt: 'Hands sealing a cardboard moving parcel with clear OPP packing tape',
    tape: TAPE_PRODUCTS[4], // OPP
    tapeFinish: 'kraft',
    focusCenter: 0.86,
  },
];

export const GiantPinningSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rollRefs = useRef<Array<HTMLDivElement | null>>([]);
  const photoRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [chapterFocus, setChapterFocus] = useState<[number, number, number]>([1, 0, 0]);

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;

      const rect = container.getBoundingClientRect();
      const progress = computePinProgress(rect.top, rect.height, window.innerHeight);

      const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth + 140);
      const tx = -progress * maxTranslate;
      track.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;

      // Physically accurate rolling rotation: theta = horizontal travel / roll radius
      const rollDeg = computeRollingDegrees(progress * maxTranslate, 110);
      rollRefs.current.forEach((el, i) => {
        if (el) {
          el.style.transform = `rotate(${(rollDeg + i * 32).toFixed(1)}deg)`;
        }
      });

      // Per-chapter proximity bloom (scale + gentle counter-tilt as photo crosses viewport center)
      const nextFocus: [number, number, number] = [0, 0, 0];
      CHAPTERS.forEach((ch, idx) => {
        const dist = Math.abs(progress - ch.focusCenter);
        const prox = remapClamped(1 - dist / 0.34, 0, 1);
        nextFocus[idx] = prox;
        const photoEl = photoRefs.current[idx];
        if (photoEl) {
          const scale = 0.88 + prox * 0.14;
          const tilt = (progress - ch.focusCenter) * 18;
          photoEl.style.transform = `scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
        }
      });

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, progress).toFixed(3)})`;
      }

      const nextChapter = progress < 0.35 ? 0 : progress < 0.7 ? 1 : 2;
      setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter));
      setChapterFocus((prev) =>
        Math.abs(prev[0] - nextFocus[0]) > 0.03 ||
        Math.abs(prev[1] - nextFocus[1]) > 0.03 ||
        Math.abs(prev[2] - nextFocus[2]) > 0.03
          ? nextFocus
          : prev
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpToChapter = (chapterIndex: number) => {
    const container = containerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const scrollable = container.offsetHeight - window.innerHeight;
    const targetFractions = [0.06, 0.5, 0.94];
    const targetY = containerTop + scrollable * targetFractions[chapterIndex];
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      ref={containerRef}
      aria-label="Why we exist — everyday moments"
      className="giant-pinning relative w-full h-[440vh] bg-[#B6FE00] crumpled-paper -mt-12 pt-12"
    >
      {/* Concave Curved Lime Brow biting upward over the Tape Slider (`.giant-brow`) */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute -top-[42px] left-0 w-full h-[46px] sm:h-[64px] fill-[#B6FE00] z-20 pointer-events-none"
        aria-hidden="true"
      >
        <path d="M0,80 L0,46 Q720,-26 1440,46 L1440,80 Z" />
      </svg>

      {/* Sticky Full-Viewport Horizontal Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between py-10 sm:py-12">
        {/* Top Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-center px-5 max-w-[920px] mx-auto"
        >
          <p className="inline-flex items-center gap-2 font-display font-extrabold text-sm sm:text-base tracking-widest uppercase text-[#003900]/85 mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#003900]" />
            WHY WE EXIST
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#003900]" />
          </p>
          <h2
            className="font-display font-black uppercase text-[#003900] leading-[0.88] tracking-[-0.02em] text-balance"
            style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.4rem)' }}
          >
            WE’RE HERE FOR THE EVERYDAY MOMENTS.
          </h2>
        </motion.div>

        {/* Horizontal Gliding Monumental Type Track */}
        <div className="relative z-10 w-full flex-1 flex items-center overflow-visible">
          <div
            ref={trackRef}
            className="flex items-center gap-24 sm:gap-36 pl-8 sm:pl-20 pr-28 will-change-transform"
          >
            {CHAPTERS.map((chapter, idx) => {
              const focus = chapterFocus[idx];
              const peelAmount = Math.max(0, (1 - focus) * 0.75);
              const crossV = 88 * (1 - focus);
              const crossH = 175 * (1 - focus);

              return (
                <div
                  key={chapter.id}
                  className="flex items-center gap-6 sm:gap-10 shrink-0 relative"
                >
                  {/* Giant "TO" with rubbery PokeText hover */}
                  <span
                    className="font-display font-black uppercase text-[#003900] leading-[0.78] tracking-[-0.03em] select-none"
                    style={{ fontSize: 'clamp(9.5rem, 27vw, 24rem)' }}
                  >
                    <PokeText text="TO" />
                  </span>

                  {/* Center Taped Photo + Scroll-Driven PeelTape + Crosshair Draw-In + Handwritten Annotation */}
                  <div className="relative flex flex-col items-center shrink-0 mx-2 sm:mx-4">
                    <div
                      ref={(el) => {
                        photoRefs.current[idx] = el;
                      }}
                      className="relative w-52 sm:w-72 md:w-80 will-change-transform"
                    >
                      {/* Two-layer PeelTape that physically presses down onto the photo as chapter enters focus */}
                      <PeelTape
                        finish={chapter.tapeFinish}
                        mode="controlled"
                        peel={peelAmount}
                        maxPeelPct={44}
                        className="!absolute -top-5 left-1/2 -translate-x-1/2 w-32 sm:w-44 h-10 sm:h-12 rotate-[4deg] z-20"
                      />
                      <div className="rounded-[44px] sm:rounded-[56px] overflow-hidden shadow-[0_22px_40px_rgba(0,57,0,0.22)] border-2 border-[#003900]/10 aspect-square bg-[#003900]/10">
                        <img
                          src={chapter.photo}
                          alt={chapter.photoAlt}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Crosshair SVG stroke-dashoffset draw-in + Handwritten Caption Below Photo */}
                    <div className="relative mt-5 pl-5 pt-3 self-center">
                      <svg
                        viewBox="0 0 175 88"
                        className="absolute -top-1 left-0 w-40 h-20 pointer-events-none"
                        aria-hidden="true"
                      >
                        <line
                          x1="18"
                          y1="0"
                          x2="22"
                          y2="84"
                          stroke="#003900"
                          strokeWidth="1.5"
                          strokeDasharray="88"
                          strokeDashoffset={crossV}
                        />
                        <line
                          x1="0"
                          y1="20"
                          x2="170"
                          y2="4"
                          stroke="#003900"
                          strokeWidth="1.5"
                          strokeDasharray="175"
                          strokeDashoffset={crossH}
                        />
                      </svg>
                      <p
                        className="font-hand text-[#003900] text-lg sm:text-xl leading-snug -rotate-2 transition-opacity duration-200"
                        style={{ opacity: 0.35 + focus * 0.65 }}
                      >
                        {chapter.noteLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Giant Verb: CREATE / FIX / PROTECT + Physically Rolling Tape Roll */}
                  <div className="relative flex items-center">
                    <h3
                      className="font-display font-black uppercase text-[#003900] leading-[0.78] tracking-[-0.03em] select-none"
                      style={{ fontSize: 'clamp(9.5rem, 27vw, 24rem)' }}
                    >
                      <PokeText text={chapter.verb} />
                    </h3>

                    {/* Physically Accurate Scroll-Rolling SweetTape Roll */}
                    <div
                      ref={(el) => {
                        rollRefs.current[idx] = el;
                      }}
                      className="absolute -bottom-8 sm:-bottom-12 right-4 sm:right-12 z-20 pointer-events-none will-change-transform"
                    >
                      <TapeRollGraphic
                        tape={chapter.tape}
                        size={220}
                        className="scale-75 sm:scale-95 lg:scale-105"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quiet Bottom Chapter Navigation + Live Scroll Progress Rail */}
        <div className="relative z-20 flex flex-col items-center gap-2.5 px-4">
          <div className="w-44 h-1 rounded-full bg-[#003900]/18 overflow-hidden">
            <div
              ref={progressBarRef}
              className="w-full h-full bg-[#003900] origin-left rounded-full"
              style={{ transform: 'scaleX(0.06)' }}
            />
          </div>
          <div className="flex items-center justify-center gap-3">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`px-4 py-1.5 rounded-full font-display font-extrabold text-sm tracking-wider uppercase transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900] ${
                  activeChapter === idx
                    ? 'bg-[#003900] text-[#B6FE00] shadow-sm'
                    : 'bg-[#003900]/10 text-[#003900] hover:bg-[#003900]/20'
                }`}
              >
                TO {ch.verb}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
