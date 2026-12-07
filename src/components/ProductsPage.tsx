import React from 'react';
import { motion } from 'motion/react';
import { SweetTapeLogo } from './SweetTapeLogo';
import { TapeRollGraphic } from './TapeRollGraphic';
import { TAPE_PRODUCTS } from '../data/tapes';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface SubPageHeaderProps {
  onNavigate: (route: AppRoute) => void;
  inkColor?: string;
}

export const SubPageHeader: React.FC<SubPageHeaderProps> = ({
  onNavigate,
  inkColor = '#003900',
}) => (
  <header className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 pt-6 sm:pt-8 pb-4 flex items-center justify-between">
    <p
      className="flex items-start gap-2.5 font-display font-black text-xs sm:text-sm leading-[1.04] tracking-tight uppercase max-w-[165px]"
      style={{ color: inkColor }}
    >
      <span aria-hidden="true" className="flex flex-col gap-1 pt-1 shrink-0">
        <span className="w-1 h-1 rounded-full bg-current" />
        <span className="w-1 h-1 rounded-full bg-current" />
        <span className="w-1 h-1 rounded-full bg-current" />
      </span>
      <span>
        STICK WITH YOU THROUGH
        <br />
        THREE GENERATIONS
      </span>
    </p>

    <button
      type="button"
      onClick={() => {
        soundEngine.playPop(500);
        onNavigate('/');
      }}
      aria-label="SweetTape — home"
      className="hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-current rounded-xl"
    >
      <SweetTapeLogo className="w-28 sm:w-36 h-auto" />
    </button>

    <div className="w-[100px] hidden sm:block" aria-hidden="true" />
  </header>
);

interface ProductsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#B6FE00] crumpled-paper pb-24">
      <SubPageHeader onNavigate={onNavigate} />

      <section className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-10 pt-6 sm:pt-10">
        <div className="text-center mb-12 sm:mb-16">
          <p className="font-display font-extrabold text-sm sm:text-base tracking-widest uppercase text-[#003900]/80 mb-2">
            OUR FAMILY
          </p>
          <h1
            className="font-display font-black uppercase text-[#003900] leading-[0.86] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(3.8rem, 11vw, 9.5rem)' }}
          >
            PICK YOUR PLAYER
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TAPE_PRODUCTS.map((tape, idx) => (
            <motion.button
              key={tape.id}
              type="button"
              onClick={() => {
                soundEngine.playTapeRip(0.14);
                onNavigate(`/products/${tape.slug}`);
              }}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[40px] crumpled-paper p-7 sm:p-8 flex flex-col items-center justify-between text-center min-h-[430px] shadow-[0_18px_38px_rgba(0,57,0,0.16)] cursor-pointer focus-visible:outline-4 focus-visible:outline-[#003900]"
              style={{ backgroundColor: tape.colors.bg }}
            >
              {/* Top character label */}
              <div className="relative z-10 w-full flex items-center justify-between">
                <span
                  className="font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase px-3 py-1 rounded-md"
                  style={{
                    backgroundColor: tape.colors.tagBg,
                    color: tape.colors.tagInk,
                  }}
                >
                  {tape.characterName}
                </span>
                <span
                  className="font-hand text-base sm:text-lg -rotate-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ color: tape.colors.ink }}
                >
                  click me!
                </span>
              </div>

              {/* Center Roll & Archetype */}
              <div className="relative z-10 my-5 flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="absolute font-display font-black uppercase text-6xl sm:text-7xl leading-none tracking-tight opacity-65 select-none pointer-events-none"
                  style={{ color: tape.colors.word }}
                >
                  {tape.archetypeMain}
                </span>
                <div className="relative z-10 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-105">
                  <TapeRollGraphic tape={tape} size={200} />
                </div>
              </div>

              {/* Bottom Title & Short Summary */}
              <div className="relative z-10">
                <h2
                  className="font-display font-black uppercase text-3xl sm:text-4xl leading-none tracking-tight"
                  style={{ color: tape.colors.ink }}
                >
                  {tape.archetypeTop} {tape.archetypeMain}
                </h2>
                <p
                  className="mt-2 text-sm font-semibold opacity-90"
                  style={{ color: tape.colors.ink }}
                >
                  {tape.shortLabel}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    </div>
  );
};
