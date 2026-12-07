import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { IMAGES } from '../data/tapes';
import { PokeText } from './PokeText';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface MakeItStickSectionProps {
  onNavigate: (route: AppRoute) => void;
}

export const MakeItStickSection: React.FC<MakeItStickSectionProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });

  // Left & right squircles converge smoothly toward the center seam while parallax-tilting
  const leftX = useTransform(scrollYProgress, [0, 0.85], [-38, 0]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-5.5, 2.6]);
  const rightX = useTransform(scrollYProgress, [0, 0.85], [38, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [4.5, -1.2]);

  // Center brown kraft tape unrolls smoothly from top to bottom across the seam to tape both squircles together!
  const tapeClip = useTransform(scrollYProgress, [0.25, 0.92], ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)']);
  const tapeOpacity = useTransform(scrollYProgress, [0.2, 0.45], [0.2, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Let's make it stick"
      className="make-it-stick relative w-full bg-[#B6FE00] crumpled-paper py-16 sm:py-24 lg:py-28 px-5 sm:px-10 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1320px] mx-auto">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-4 items-stretch">
          {/* LEFT SQUIRCLE CARD: Editorial Photo of Arms Holding SweetTape Rolls */}
          <motion.div
            style={{ x: leftX, rotate: leftRotate }}
            className="relative overflow-hidden rounded-[64px] sm:rounded-[110px] lg:rounded-[150px] aspect-[4/3.6] lg:aspect-auto lg:min-h-[580px] bg-[#D6BCFF] shadow-[0_24px_48px_rgba(0,57,0,0.18)] group"
          >
            <img
              src={IMAGES.makeItStickArms}
              alt="Five colorful rolls of SweetTape cradled in someone’s arms wearing a rainbow knit vest"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>

          {/* CENTER VERTICAL KRAFT TAPE STRIP — Physically Unrolls Top-to-Bottom On Scroll to Seal Both Cards */}
          <motion.div
            style={{ clipPath: tapeClip, opacity: tapeOpacity }}
            aria-hidden="true"
            className="hidden lg:block kraft-tape-strip absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[96px] h-[360px] z-20 pointer-events-none rotate-[1.2deg]"
          />

          {/* RIGHT SQUIRCLE CARD: Deep Forest Green LET'S MAKE IT STICK! */}
          <motion.button
            type="button"
            style={{ x: rightX, rotate: rightRotate }}
            onClick={() => {
              soundEngine.playPop(540);
              onNavigate('/products');
            }}
            whileHover={{ scale: 1.018 }}
            whileTap={{ scale: 0.99 }}
            className="relative overflow-hidden rounded-[64px] sm:rounded-[110px] lg:rounded-[150px] min-h-[420px] sm:min-h-[520px] lg:min-h-[580px] bg-[#003900] text-[#B6FE00] shadow-[0_24px_48px_rgba(0,57,0,0.24)] flex flex-col items-center justify-center text-center px-8 sm:px-14 py-14 cursor-pointer focus-visible:outline-4 focus-visible:outline-[#003900]"
          >
            <h2
              className="font-display font-black uppercase leading-[0.86] tracking-[-0.02em] select-none"
              style={{ fontSize: 'clamp(4.2rem, 8.2vw, 7.6rem)' }}
            >
              <span className="block">
                <PokeText text="LET’S" />
              </span>
              <span className="block">
                <PokeText text="MAKE IT" />
              </span>
              <span className="block">
                <PokeText text="STICK!" />
              </span>
            </h2>
            <p className="mt-8 sm:mt-10 text-[#B6FE00] font-semibold text-base sm:text-lg tracking-tight">
              For everything that matters.
            </p>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
