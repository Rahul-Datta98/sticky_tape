import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { SubPageHeader } from './ProductsPage';
import { NEWS_ARTICLES, type NewsArticle } from '../data/tapes';
import { filterNewsStories } from '../utils/sliderMath';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface NewsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const NewsPage: React.FC<NewsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'ALL' | 'EVENT' | 'NEWS'>('ALL');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  const visibleArticles = filterNewsStories(NEWS_ARTICLES, filter);
  const highlight = NEWS_ARTICLES[0];

  const tabs: Array<{ key: 'ALL' | 'EVENT' | 'NEWS'; count: string }> = [
    { key: 'ALL', count: '02' },
    { key: 'EVENT', count: '01' },
    { key: 'NEWS', count: '01' },
  ];

  return (
    <div className="min-h-screen bg-[#B6FE00] crumpled-paper pb-24">
      <SubPageHeader onNavigate={onNavigate} />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-10 pt-6 sm:pt-10">
        <div className="text-center mb-12">
          <p className="font-display font-extrabold text-sm sm:text-base tracking-widest uppercase text-[#003900]/80 mb-2">
            NEWS
          </p>
          <h1
            className="font-display font-black uppercase text-[#003900] leading-[0.86] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(3.8rem, 11vw, 9.2rem)' }}
          >
            WHAT’S ROLLING
          </h1>
          <p className="mt-4 font-hand text-2xl text-[#003900]">
            catch the latest update, events of sweettape
          </p>
        </div>

        {/* Highlight Story Banner */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playPop(500);
            setSelectedArticle(highlight);
          }}
          className="group w-full text-left rounded-[44px] bg-[#003900] text-[#B6FE00] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_48px_rgba(0,57,0,0.22)] hover:scale-[1.008] transition-transform cursor-pointer focus-visible:outline-4 focus-visible:outline-[#003900]"
        >
          <div className="lg:col-span-6 overflow-hidden min-h-[280px] sm:min-h-[380px]">
            <img
              src={highlight.image}
              alt={highlight.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold uppercase text-sm tracking-widest text-[#B6FE00]/80">
                HIGHLIGHT · {highlight.category}
              </span>
              <span className="font-display font-black text-lg tabular-nums">
                {highlight.day} {highlight.monthYear}
              </span>
            </div>

            <div className="my-6">
              <h2 className="font-display font-black uppercase text-4xl sm:text-5xl lg:text-6xl leading-[0.9] tracking-tight">
                {highlight.title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#E4FF9A] font-medium leading-relaxed">
                {highlight.summary}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 font-display font-black uppercase text-xl tracking-wide">
              READ STORY
              <ArrowUpRight className="w-5 h-5 stroke-[2.6] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </div>
        </button>

        {/* Interactive Category Filter Bar */}
        <div className="mt-14 flex flex-wrap items-center gap-3" role="group" aria-label="Filter stories">
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  soundEngine.playPop(460);
                  setFilter(tab.key);
                }}
                className={`px-5 py-2.5 rounded-full font-display font-black uppercase text-lg tracking-wide transition-all cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#003900] text-[#B6FE00] shadow-md'
                    : 'bg-[#003900]/12 text-[#003900] hover:bg-[#003900]/22'
                }`}
              >
                {tab.key} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Filtered Story Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => {
                soundEngine.playPop(520);
                setSelectedArticle(article);
              }}
              className="group text-left rounded-[36px] bg-[#F7F8F3] text-[#003900] p-7 sm:p-9 shadow-[0_14px_30px_rgba(0,57,0,0.14)] flex flex-col justify-between gap-6 hover:-translate-y-1 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#003900]"
            >
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold tracking-wider uppercase text-[#003900]/70">
                <span>{article.category}</span>
                <time className="tabular-nums">
                  {article.day} {article.monthYear}
                </time>
              </div>
              <div>
                <h3 className="font-display font-black uppercase text-3xl sm:text-4xl leading-[0.94] tracking-tight group-hover:text-[#1D6B00] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-3 text-base text-[#003900]/80 leading-relaxed">{article.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-display font-black uppercase text-lg tracking-wide">
                OPEN STORY
                <ArrowUpRight className="w-4 h-4 stroke-[2.6]" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-50 bg-[#002800]/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.article
              initial={{ y: 36, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-[36px] bg-[#F7F8F3] text-[#003900] p-7 sm:p-10 shadow-2xl"
              aria-label={selectedArticle.title}
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#B6FE00] text-[#003900] flex items-center justify-center hover:scale-105 cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2.6]" />
              </button>

              <p className="font-display font-extrabold uppercase text-sm tracking-widest text-[#003900]/65">
                {selectedArticle.category} · {selectedArticle.day} {selectedArticle.monthYear}
              </p>
              <h2 className="mt-2 font-display font-black uppercase text-4xl sm:text-5xl leading-[0.9] tracking-tight pr-10">
                {selectedArticle.title}
              </h2>

              <div className="mt-6 rounded-[24px] overflow-hidden aspect-[16/10]">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[#003900]/90">
                {selectedArticle.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
