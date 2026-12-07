import React, { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TAPE_PRODUCTS } from '../data/tapes';
import { TapeRollGraphic } from './TapeRollGraphic';
import { TapeRoll3D } from './TapeRoll3D';
import { PeelTape, type TapeFinish } from './PeelTape';
import {
  wrapIndex,
  shortestCircularDelta,
  computeOrbitSlotPosition,
} from '../utils/sliderMath';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface TapeSliderSectionProps {
  onNavigate: (route: AppRoute) => void;
}

function getTapeFinishForId(id: string): TapeFinish {
  if (id === 'cloth') return 'black';
  if (id === 'double') return 'tissue';
  if (id === 'stationery' || id === 'opp-quiet') return 'clear';
  if (id === 'opp') return 'kraft';
  return 'masking';
}

const ORBIT_RADIUS = 250;

export const TapeSliderSection: React.FC<TapeSliderSectionProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevBg, setPrevBg] = useState(TAPE_PRODUCTS[0].colors.bg);
  const [wheelStep, setWheelStep] = useState(0);
  const [transitionKey, setTransitionKey] = useState(0);

  // Pointer drag state for the right-edge "ROLL IT!" circular orbit rail
  const railDragStartY = useRef<number | null>(null);
  const railDragged = useRef(false);
  const wheelCooldownRef = useRef(0);

  const activeTape = TAPE_PRODUCTS[activeIndex];
  const activeFinish = getTapeFinishForId(activeTape.id);

  const selectTape = useCallback(
    (targetIdx: number) => {
      const wrapped = wrapIndex(targetIdx, TAPE_PRODUCTS.length);
      if (wrapped === activeIndex) return;
      const delta = shortestCircularDelta(activeIndex, wrapped, TAPE_PRODUCTS.length);
      setPrevBg(TAPE_PRODUCTS[activeIndex].colors.bg);
      setActiveIndex(wrapped);
      setWheelStep((prev) => prev + delta);
      setTransitionKey((k) => k + 1);
      soundEngine.playTapeRip(0.13);
    },
    [activeIndex]
  );

  const handleStep = useCallback(
    (dir: number) => {
      selectTape(activeIndex + dir);
    },
    [activeIndex, selectTape]
  );

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    railDragStartY.current = e.clientY;
    railDragged.current = false;
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (railDragStartY.current === null) return;
    const dy = e.clientY - railDragStartY.current;
    if (Math.abs(dy) >= 44) {
      railDragged.current = true;
      railDragStartY.current = e.clientY;
      handleStep(dy > 0 ? 1 : -1);
    }
  };

  const handleRailPointerUp = () => {
    railDragStartY.current = null;
  };

  const handleRailWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - wheelCooldownRef.current < 260) return;
    if (Math.abs(e.deltaY) > 18) {
      wheelCooldownRef.current = now;
      handleStep(e.deltaY > 0 ? 1 : -1);
    }
  };

  const descriptionWords = activeTape.sliderCopy.split(' ');

  return (
    <section
      aria-label="Meet the one who sticks"
      className="tape-slider-parent relative w-full min-h-[860px] lg:min-h-[960px] overflow-hidden flex flex-col justify-between py-16 sm:py-24"
      style={{ backgroundColor: prevBg }}
    >
      {/* Top-to-Bottom Concave Arc-Cut Curtain Wipe (exact sweet-tape.com `.bg-layer--next.arc-cut`) */}
      <div
        key={`bg-${transitionKey}`}
        className="absolute inset-x-0 top-0 bottom-[-64px] animate-arc-curtain pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-full h-full crumpled-paper"
          style={{
            backgroundColor: activeTape.colors.bg,
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 56px), 50% 100%, 0 calc(100% - 56px))',
          }}
        />
      </div>

      {/* Top Center Subhead Tag (synced sweep-paint feel) */}
      <div className="relative z-20 flex justify-center pt-4">
        <motion.span
          key={`subhead-${activeTape.id}`}
          initial={{ y: -16, opacity: 0.7 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-md font-display font-extrabold text-sm sm:text-base tracking-wide uppercase shadow-sm transition-colors duration-300"
          style={{
            backgroundColor: activeTape.colors.tagBg,
            color: activeTape.colors.tagInk,
          }}
        >
          <span aria-hidden="true" className="flex flex-col gap-[2px]">
            <span className="w-[3px] h-[3px] rounded-full bg-current" />
            <span className="w-[3px] h-[3px] rounded-full bg-current" />
            <span className="w-[3px] h-[3px] rounded-full bg-current" />
          </span>
          MEET THE ONE WHO STICKS
        </motion.span>
      </div>

      {/* Main Interactive Showcase Grid */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-5 sm:px-10 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
        {/* LEFT COLUMN: 3 Capability Tags + Masked Word-Rise Description + Controls */}
        <div className="lg:col-span-3 flex flex-col items-start gap-7 order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`tags-${activeTape.id}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap lg:flex-col items-start gap-2.5"
            >
              {activeTape.tags.map((tag, idx) => (
                <motion.h6
                  key={tag}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.32, delay: idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg font-display font-extrabold text-sm sm:text-base tracking-wide uppercase shadow-sm"
                  style={{
                    backgroundColor: activeTape.colors.tagBg,
                    color: activeTape.colors.tagInk,
                  }}
                >
                  <span aria-hidden="true" className="flex flex-col gap-[2px]">
                    <span className="w-[3px] h-[3px] rounded-full bg-current" />
                    <span className="w-[3px] h-[3px] rounded-full bg-current" />
                    <span className="w-[3px] h-[3px] rounded-full bg-current" />
                  </span>
                  {tag}
                </motion.h6>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Masked staggered word-rise description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`copy-${activeTape.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-base sm:text-lg font-semibold leading-snug max-w-[265px]"
              style={{ color: activeTape.colors.ink }}
            >
              {descriptionWords.map((word, wIdx) => (
                <span key={`${word}-${wIdx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '115%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.42,
                      delay: 0.08 + wIdx * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.p>
          </AnimatePresence>

          {/* Compact Prev / Next Accessibility Controls + Drag Hint */}
          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous tape"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-white/90 text-[#003900] shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900]"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.6]" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next tape"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-white/90 text-[#003900] shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900]"
              >
                <ChevronRight className="w-5 h-5 stroke-[2.6]" />
              </button>
              <span
                className="ml-1 font-display font-black text-base tracking-wider tabular-nums"
                style={{ color: activeTape.colors.ink }}
              >
                0{activeIndex + 1} / 0{TAPE_PRODUCTS.length}
              </span>
            </div>
            <p
              className="text-xs font-bold uppercase tracking-wider opacity-75"
              style={{ color: activeTape.colors.ink }}
            >
              Drag 3D roll to spin • Click or drag dial
            </p>
          </div>
        </div>

        {/* CENTER STAGE: Giant Archetype Type + Flanking Peel-Taped Photos + Real 3D Draggable Tape Roll + EXPLORE Stamp */}
        <div className="lg:col-span-6 relative flex items-center justify-center min-h-[470px] sm:min-h-[610px] order-1 lg:order-2">
          {/* Giant Background Archetype Typography */}
          <AnimatePresence mode="wait">
            <motion.h2
              key={`word-${activeTape.id}`}
              initial={{ opacity: 0, scale: 0.9, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.06, y: -22 }}
              transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-between py-2 sm:py-4 text-center font-display font-black uppercase leading-[0.82] tracking-[-0.03em] select-none pointer-events-none whitespace-nowrap"
              style={{
                color: activeTape.colors.word,
                fontSize: 'clamp(6.4rem, 15.5vw, 14.8rem)',
              }}
            >
              <span>{activeTape.archetypeTop}</span>
              <span>{activeTape.archetypeMain}</span>
            </motion.h2>
          </AnimatePresence>

          {/* Left Taped Lifestyle Photo Card with Two-Layer Physical PeelTape */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`photo-left-${activeTape.id}`}
              initial={{ opacity: 0, x: -42, rotate: -18, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, rotate: -8, scale: 1 }}
              exit={{ opacity: 0, x: -28, rotate: -14, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:block absolute -left-4 xl:-left-20 top-20 w-40 md:w-48 z-10"
            >
              <PeelTape
                finish={activeFinish}
                mode="loop"
                loopDelayMs={400}
                className="!absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 -rotate-2 z-20"
              />
              <div className="rounded-[28px] overflow-hidden shadow-[0_20px_38px_rgba(0,0,0,0.28)] border-2 border-white/25 aspect-square bg-white/10">
                <img
                  src={activeTape.showcasePhotos[0]}
                  alt={`${activeTape.shortLabel} in creative everyday use`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Taped Lifestyle Photo Card with Two-Layer Physical PeelTape */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`photo-right-${activeTape.id}`}
              initial={{ opacity: 0, x: 42, rotate: 18, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, rotate: 9, scale: 1 }}
              exit={{ opacity: 0, x: 28, rotate: 14, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:block absolute -right-2 xl:-right-8 top-28 w-40 md:w-48 z-10"
            >
              <PeelTape
                finish={activeFinish}
                mode="loop"
                loopDelayMs={1700}
                className="!absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-8 rotate-3 z-20"
              />
              <div className="rounded-[28px] overflow-hidden shadow-[0_20px_38px_rgba(0,0,0,0.28)] border-2 border-white/25 aspect-square bg-white/10">
                <img
                  src={activeTape.showcasePhotos[1]}
                  alt={`${activeTape.shortLabel} styling showcase`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Center Real 3D PBR Draggable Tape Roll (persistently mounted for instant 0ms texture swaps!) */}
          <div className="relative z-20 drop-shadow-[0_26px_42px_rgba(0,0,0,0.32)]">
            <TapeRoll3D
              tape={activeTape}
              size={332}
              rotX={0.22}
              rotY={-0.38}
              rotZ={0}
              draggable
              onClick={() => {
                soundEngine.playPop(540);
                onNavigate(`/products/${activeTape.slug}`);
              }}
              className="scale-[0.84] sm:scale-100"
            />
          </div>

          {/* Rotating Dotted Circular EXPLORE Stamp Link */}
          <motion.button
            type="button"
            onClick={() => {
              soundEngine.playPop(580);
              onNavigate(`/products/${activeTape.slug}`);
            }}
            whileHover={{ scale: 1.09, rotate: 8 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`Explore ${activeTape.name}`}
            className="absolute z-30 top-8 sm:top-10 right-4 sm:right-12 md:right-16 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white text-[#003900] shadow-[0_14px_30px_rgba(0,0,0,0.22)] flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900]"
          >
            {/* Spinning dotted perimeter ring */}
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-1.5 w-[calc(100%-12px)] h-[calc(100%-12px)] animate-slow-spin pointer-events-none"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#003900"
                strokeWidth="3"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display font-black text-2xl sm:text-[26px] tracking-tight leading-none rotate-[10deg]">
              EXPLORE
            </span>
            <span className="w-7 h-7 rounded-full bg-[#B6FE00] text-[#003900] flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 stroke-[2.8]" />
            </span>
          </motion.button>
        </div>

        {/* RIGHT COLUMN: True Circular Dashed Orbit Rail ("ROLL IT!") */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-end justify-center order-3">
          {/* Desktop: True Circular Dashed Orbit Rail anchored off right edge */}
          <div
            data-cursor="grab"
            onPointerDown={handleRailPointerDown}
            onPointerMove={handleRailPointerMove}
            onPointerUp={handleRailPointerUp}
            onPointerCancel={handleRailPointerUp}
            onWheel={handleRailWheel}
            role="group"
            aria-label="Choose a SweetTape roll"
            className="hidden lg:block relative w-[260px] h-[540px] select-none cursor-grab active:cursor-grabbing"
          >
            {/* Giant Dashed Circular Orbit Ring centered to the right */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 -translate-y-1/2 rounded-full border-2 border-dashed pointer-events-none transition-colors duration-300"
              style={{
                width: ORBIT_RADIUS * 2,
                height: ORBIT_RADIUS * 2,
                left: 62,
                borderColor: `${activeTape.colors.ink}55`,
              }}
            />

            {/* "ROLL IT!" Tilted Callout beside Active Apex Slot */}
            <span
              className="absolute left-6 top-1/2 -translate-y-[96px] -rotate-12 font-display font-black uppercase text-base tracking-wide pointer-events-none z-30"
              style={{
                color: activeTape.colors.ink,
              }}
            >
              ROLL IT!
            </span>

            {/* 6 Tape Rolls Orbiting Mathematically on the Dashed Circle */}
            {TAPE_PRODUCTS.map((tape, idx) => {
              const isSelected = idx === activeIndex;
              const relOffset = shortestCircularDelta(activeIndex, idx, TAPE_PRODUCTS.length);
              const { x, y } = computeOrbitSlotPosition(relOffset, ORBIT_RADIUS, 31);
              // Circle center sits at (62 + ORBIT_RADIUS, 270)
              const cx = 62 + ORBIT_RADIUS + x;
              const cy = 270 + y;
              const rollSize = isSelected ? 86 : 66;

              return (
                <motion.button
                  key={tape.id}
                  type="button"
                  aria-label={tape.name}
                  aria-pressed={isSelected}
                  onClick={() => {
                    if (!railDragged.current) {
                      selectTape(idx);
                    }
                  }}
                  animate={{
                    x: cx - rollSize / 2,
                    y: cy - rollSize / 2,
                    scale: isSelected ? 1.12 : 0.88,
                    rotate: wheelStep * -26,
                  }}
                  whileHover={{ scale: isSelected ? 1.16 : 0.98 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  style={{ width: rollSize, height: rollSize }}
                  className={`absolute top-0 left-0 rounded-full p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected
                      ? 'ring-4 ring-white shadow-[0_12px_28px_rgba(0,0,0,0.34)] z-20'
                      : 'opacity-85 hover:opacity-100 z-10'
                  }`}
                >
                  <TapeRollGraphic tape={tape} size={rollSize - 8} className="w-full h-full" />
                </motion.button>
              );
            })}
          </div>

          {/* Mobile / Tablet Compact Horizontal Selector */}
          <div className="lg:hidden flex flex-col items-center gap-3 w-full">
            <span
              className="font-display font-black uppercase text-base tracking-wide -rotate-6"
              style={{ color: activeTape.colors.ink }}
            >
              ROLL IT!
            </span>
            <div className="flex items-center justify-center gap-2.5 flex-wrap">
              {TAPE_PRODUCTS.map((tape, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={tape.id}
                    type="button"
                    aria-label={tape.name}
                    aria-pressed={isSelected}
                    onClick={() => selectTape(idx)}
                    className={`rounded-full p-1 transition-transform cursor-pointer ${
                      isSelected
                        ? 'ring-4 ring-white scale-110 shadow-lg'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <TapeRollGraphic tape={tape} size={isSelected ? 64 : 52} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
