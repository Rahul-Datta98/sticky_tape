import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SubPageHeader } from './ProductsPage';
import { IMAGES } from '../data/tapes';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

const OBSERVATIONS = [
  {
    num: '01',
    title: 'ROWS OF PRODUCTS.',
    sub: 'Walk down any hardware or stationery aisle and it looks the same everywhere.',
  },
  {
    num: '02',
    title: 'ENDLESS CHOICES THAT SOMEHOW ALL BLUR TOGETHER.',
    sub: 'same material. same roll. same routine.',
  },
  {
    num: '03',
    title: 'SAME PLAIN PACKAGING.',
    sub: 'Very few stood out. Even fewer felt memorable.',
  },
];

const PILLARS = [
  { label: 'CLEARER', bg: '#FA8005', ink: '#FFF3B0', rot: '-3deg' },
  { label: 'EASY TO CHOOSE', bg: '#50CBFF', ink: '#003900', rot: '2.5deg' },
  { label: 'RECOGNISABLE', bg: '#FF7B5F', ink: '#4D1105', rot: '-2deg' },
  { label: 'MORE HUMAN', bg: '#2E3EAC', ink: '#DCE1FF', rot: '3deg' },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#B6FE00] crumpled-paper pb-24">
      <SubPageHeader onNavigate={onNavigate} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 pt-6 sm:pt-12">
        {/* Hero Statement */}
        <div className="text-center max-w-5xl mx-auto">
          <h1
            className="font-display font-black uppercase text-[#003900] leading-[0.86] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(3.6rem, 10vw, 8.8rem)' }}
          >
            THREE GENERATIONS.
            <br />
            ONE SHARED BELIEF.
          </h1>
          <p className="mt-6 font-hand text-2xl sm:text-3xl text-[#003900] -rotate-1">
            we’ve believed that even the simplest products deserve thoughtful design.
          </p>
        </div>

        {/* 01 / 02 / 03 Editorial Observations */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {OBSERVATIONS.map((obs, idx) => (
            <motion.div
              key={obs.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative kraft-cardboard rounded-[36px] p-8 shadow-[0_18px_38px_rgba(0,57,0,0.16)] flex flex-col justify-between min-h-[260px]"
            >
              <div
                aria-hidden="true"
                className="masking-tape-strip absolute -top-4 left-8 w-28 h-8 -rotate-3"
              />
              <span className="font-display font-black text-2xl text-[#764809]/65 tabular-nums">
                {obs.num}
              </span>
              <div className="mt-4">
                <h2 className="font-display font-black uppercase text-[#5C3604] text-3xl sm:text-4xl leading-[0.9] tracking-tight">
                  {obs.title}
                </h2>
                <p className="mt-3 font-hand text-xl text-[#5C3604]/90">{obs.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Made For A Reason Showcase */}
        <div className="mt-20 rounded-[56px] bg-[#003900] crumpled-paper crumpled-paper-dark text-[#B6FE00] p-8 sm:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-2xl">
          <div className="lg:col-span-7">
            <p className="font-display font-extrabold uppercase text-sm tracking-widest opacity-80 mb-3">
              MADE FOR A REASON · GOOD THINGS STICK
            </p>
            <h2
              className="font-display font-black uppercase leading-[0.88] tracking-tight"
              style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.2rem)' }}
            >
              THAT&apos;S WHY SWEET TAPE EXISTS.
            </h2>
            <p className="mt-6 text-lg sm:text-xl font-medium text-[#E5FF9E] leading-relaxed">
              To reimagine an everyday essential as something more thoughtful, expressive and full
              of heart.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div
              aria-hidden="true"
              className="masking-tape-strip absolute -top-4 left-1/2 -translate-x-1/2 w-36 h-9 rotate-2 z-20"
            />
            <div className="rounded-[36px] overflow-hidden shadow-2xl border-2 border-[#B6FE00]/25 aspect-[4/3]">
              <img
                src={IMAGES.makeItStickArms}
                alt="SweetTape colorful rolls held together"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* We Didn't Want To Be Louder — 4 Taped Pillars */}
        <div className="mt-20 text-center">
          <h2
            className="font-display font-black uppercase text-[#003900] leading-[0.9] tracking-tight"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)' }}
          >
            WE DIDN’T WANT TO BE LOUDER.
            <br />
            WE WANTED TO BE
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                style={{ backgroundColor: pillar.bg, color: pillar.ink, transform: `rotate(${pillar.rot})` }}
                className="relative rounded-[34px] crumpled-paper p-8 min-h-[210px] flex items-center justify-center shadow-[0_18px_36px_rgba(0,57,0,0.16)] hover:rotate-0 transition-transform duration-300"
              >
                <div
                  aria-hidden="true"
                  className="masking-tape-strip absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-7"
                />
                <span className="font-display font-black uppercase text-4xl sm:text-5xl leading-[0.9] tracking-tight">
                  {pillar.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <p className="font-hand text-2xl sm:text-3xl text-[#003900]">
              We believe the world is better with
            </p>
            <p
              className="mt-2 font-display font-black uppercase text-[#003900] leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.5rem)' }}
            >
              MORE COLOUR, MORE HEART, AND YES — BETTER TAPE.
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playPop(560);
                onNavigate('/products');
              }}
              className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#003900] text-[#B6FE00] font-display font-black uppercase text-2xl tracking-wide shadow-lg hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              EXPLORE OUR FAMILY
              <ArrowUpRight className="w-6 h-6 stroke-[2.8]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
