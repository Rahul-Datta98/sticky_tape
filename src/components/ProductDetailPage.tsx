import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TAPE_PRODUCTS } from '../data/tapes';
import { TapeRollGraphic } from './TapeRollGraphic';
import { SubPageHeader } from './ProductsPage';
import { wrapIndex } from '../utils/sliderMath';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug, onNavigate }) => {
  const currentIndex = Math.max(
    0,
    TAPE_PRODUCTS.findIndex((t) => t.slug === slug)
  );
  const tape = TAPE_PRODUCTS[currentIndex];
  const nextTape = TAPE_PRODUCTS[wrapIndex(currentIndex + 1, TAPE_PRODUCTS.length)];

  const [selectedSiblingIdx, setSelectedSiblingIdx] = useState(0);

  useEffect(() => {
    setSelectedSiblingIdx(0);
  }, [slug]);

  const activeSibling = tape.siblingColors?.[selectedSiblingIdx];

  return (
    <div
      className="min-h-screen crumpled-paper transition-colors duration-500"
      style={{ backgroundColor: tape.colors.bg }}
    >
      <SubPageHeader onNavigate={onNavigate} inkColor={tape.colors.ink} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 pt-4 pb-24">
        {/* Back to Our Family */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playPop(420);
            onNavigate('/products');
          }}
          className="inline-flex items-center gap-2 font-display font-black uppercase text-base tracking-wide px-4 py-2 rounded-full bg-white/85 text-[#003900] shadow-sm hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900]"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.6]" />
          OUR FAMILY
        </button>

        {/* Hero Product Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p
              className="font-display font-extrabold text-sm sm:text-base tracking-widest uppercase mb-2"
              style={{ color: tape.colors.ink }}
            >
              {tape.shortLabel} · {tape.characterName}
            </p>
            <h1
              className="font-display font-black uppercase leading-[0.84] tracking-[-0.025em]"
              style={{
                color: tape.colors.word,
                fontSize: 'clamp(4.4rem, 11vw, 9.2rem)',
              }}
            >
              <span className="block">{tape.archetypeTop}</span>
              <span className="block">{tape.archetypeMain}</span>
            </h1>
            <p
              className="mt-6 text-lg sm:text-2xl font-semibold leading-snug max-w-xl"
              style={{ color: tape.colors.ink }}
            >
              {tape.detailTagline}
            </p>

            {/* Capability tags */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {tape.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-lg font-display font-extrabold text-sm tracking-wide uppercase"
                  style={{
                    backgroundColor: tape.colors.tagBg,
                    color: tape.colors.tagInk,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Interactive Sibling Colour Switcher (Cloth & OPP) */}
            {tape.siblingColors && tape.siblingColors.length > 0 && (
              <div className="mt-8">
                <p
                  className="font-display font-extrabold uppercase text-sm tracking-wider mb-3"
                  style={{ color: tape.colors.ink }}
                >
                  THE SIBLINGS — tap to explore the colours
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {tape.siblingColors.map((col, idx) => (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => {
                        setSelectedSiblingIdx(idx);
                        soundEngine.playPop(480 + idx * 45);
                      }}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all cursor-pointer ${
                        selectedSiblingIdx === idx
                          ? 'bg-white text-[#003900] shadow-md scale-105 ring-2 ring-[#003900]'
                          : 'bg-white/75 text-[#003900] hover:bg-white'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: col.hex }}
                      />
                      {col.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interactive Roll & Taped Photo Collage */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6">
            <motion.div
              key={`${tape.id}-${selectedSiblingIdx}`}
              initial={{ scale: 0.85, rotate: -18, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 240, damping: 20 }}
              whileHover={{ rotate: 10, scale: 1.04 }}
              className="relative z-20"
            >
              <TapeRollGraphic
                tape={tape}
                size={340}
                overrideOuter={activeSibling?.hex}
                overrideFace={activeSibling?.faceHex}
                overrideFooter={
                  activeSibling ? `NORMAL • ${activeSibling.name.toUpperCase()}` : undefined
                }
              />
            </motion.div>

            <div className="hidden sm:block absolute -bottom-2 -right-2 w-40 rotate-[7deg] z-10">
              <div
                aria-hidden="true"
                className="masking-tape-strip absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 z-20"
              />
              <div className="rounded-[24px] overflow-hidden shadow-xl border-2 border-white/40 aspect-square">
                <img
                  src={tape.showcasePhotos[0]}
                  alt={`${tape.shortLabel} in action`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ORIGIN Story Sheet */}
        <div className="mt-16 sm:mt-24 kraft-cardboard rounded-[44px] p-8 sm:p-14 shadow-[0_24px_48px_rgba(0,0,0,0.2)] relative">
          <div
            aria-hidden="true"
            className="masking-tape-strip absolute -top-5 left-12 w-40 h-10 -rotate-3"
          />
          <p className="font-display font-black uppercase text-sm tracking-widest text-[#764809]/80 mb-3">
            ORIGIN — {tape.characterName.toUpperCase()}
          </p>
          <p className="font-display font-black uppercase text-[#5C3604] text-3xl sm:text-5xl leading-[0.98] tracking-tight max-w-4xl">
            {tape.originStory}
          </p>
        </div>

        {/* SUPER POWERS Triad */}
        <div className="mt-14 sm:mt-20">
          <p
            className="font-display font-black uppercase text-base tracking-widest mb-6"
            style={{ color: tape.colors.ink }}
          >
            POWERS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {tape.powers.map((power, i) => (
              <div
                key={power.title}
                className="rounded-[32px] bg-[#F7F8F3] text-[#003900] p-7 sm:p-8 shadow-[0_14px_30px_rgba(0,0,0,0.14)] flex flex-col justify-between"
              >
                <span className="font-display font-black text-sm text-[#003900]/45 tabular-nums">
                  0{i + 1}
                </span>
                <div className="mt-4">
                  <h2 className="font-display font-black uppercase text-3xl sm:text-4xl leading-[0.9] tracking-tight">
                    {power.title}
                  </h2>
                  <p className="mt-3 text-base text-[#003900]/80 font-medium leading-relaxed">
                    {power.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Character Quote & Everyday Manifesto */}
        <div className="mt-14 sm:mt-20 rounded-[40px] bg-[#003900] text-[#B6FE00] p-8 sm:p-14 text-center shadow-xl">
          <p className="font-display font-extrabold uppercase text-xs sm:text-sm tracking-widest opacity-80">
            WE BUILT FOR EVERYDAY MOMENTS. NOT INDUSTRIAL—JUST REAL LIFE.
          </p>
          <blockquote
            className="mt-4 font-display font-black uppercase leading-[0.95] tracking-tight max-w-3xl mx-auto"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            “{tape.quote}”
          </blockquote>
        </div>

        {/* MEET THE NEXT FAMILY Banner */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => {
              soundEngine.playTapeRip(0.14);
              onNavigate(`/products/${nextTape.slug}`);
            }}
            className="group w-full rounded-[40px] p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_18px_38px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.01] cursor-pointer focus-visible:outline-4 focus-visible:outline-[#003900]"
            style={{ backgroundColor: nextTape.colors.bg }}
          >
            <div className="flex items-center gap-5 text-left">
              <div className="transition-transform duration-300 group-hover:rotate-12">
                <TapeRollGraphic tape={nextTape} size={96} />
              </div>
              <div>
                <p
                  className="font-display font-extrabold uppercase text-xs sm:text-sm tracking-widest opacity-85"
                  style={{ color: nextTape.colors.ink }}
                >
                  MEET THE NEXT FAMILY · NEXT UP
                </p>
                <h3
                  className="font-display font-black uppercase text-4xl sm:text-6xl leading-none tracking-tight"
                  style={{ color: nextTape.colors.ink }}
                >
                  {nextTape.archetypeTop} {nextTape.archetypeMain}
                </h3>
              </div>
            </div>
            <span className="w-14 h-14 rounded-full bg-white text-[#003900] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-1.5">
              <ArrowRight className="w-6 h-6 stroke-[2.8]" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
