import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { SplitText } from './SplitTextLink';
import { IMAGES } from '../data/tapes';
import { computePullResistance } from '../utils/sliderMath';
import { soundEngine } from '../utils/soundEngine';

export type AppRoute =
  | '/'
  | '/products'
  | '/about'
  | '/news'
  | '/contact'
  | `/products/${string}`;

interface PullMeNavProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: Array<{ label: string; route: AppRoute; preview: string }> = [
  { label: 'HOME', route: '/', preview: IMAGES.makeItStickArms },
  { label: 'ABOUT', route: '/about', preview: IMAGES.lemonWatercolor },
  { label: 'OUR FAMILY', route: '/products', preview: IMAGES.createCraft },
  { label: 'NEWS', route: '/news', preview: IMAGES.protectPacking },
  { label: 'CONTACT', route: '/contact', preview: IMAGES.giftBox },
];

export const PullMeNav: React.FC<PullMeNavProps> = ({ currentRoute, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<AppRoute | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);

  const dragStartYRef = useRef<number | null>(null);
  const didDragTriggerRef = useRef(false);

  const visibleItems =
    currentRoute === '/' ? NAV_ITEMS.filter((item) => item.route !== '/') : NAV_ITEMS;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const toggleDrawer = () => {
    if (didDragTriggerRef.current) {
      didDragTriggerRef.current = false;
      return;
    }
    soundEngine.playTapeRip(0.18);
    setIsOpen((prev) => !prev);
  };

  // Tactile elastic pointer drag-to-pull physics on the hanging PULL ME tape tab
  const handleTabPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartYRef.current = e.clientY;
    didDragTriggerRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleTabPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const dy = e.clientY - dragStartYRef.current;
    if (!isOpen && dy > 0) {
      const elastic = computePullResistance(dy, 84);
      setPullOffset(elastic);
      if (dy > 62) {
        didDragTriggerRef.current = true;
        dragStartYRef.current = null;
        setPullOffset(0);
        soundEngine.playTapeRip(0.22);
        setIsOpen(true);
      }
    } else if (isOpen && dy < -32) {
      didDragTriggerRef.current = true;
      dragStartYRef.current = null;
      setPullOffset(0);
      soundEngine.playTapeRip(0.14);
      setIsOpen(false);
    }
  };

  const handleTabPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current !== null) {
      const dy = e.clientY - dragStartYRef.current;
      if (!isOpen && dy > 34) {
        didDragTriggerRef.current = true;
        soundEngine.playTapeRip(0.2);
        setIsOpen(true);
      }
    }
    dragStartYRef.current = null;
    setPullOffset(0);
  };

  const handleLinkClick = (route: AppRoute) => {
    soundEngine.playPop(520);
    setIsOpen(false);
    onNavigate(route);
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  return (
    <>
      {/* Backdrop when drawer is pulled open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-[#002800]/42 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Main Navigation — Hanging "PULL ME" Perforated Tape Drawer */}
      <nav aria-label="Main" className="fixed top-0 right-4 sm:right-7 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="pull-drawer"
              initial={{ y: -390, opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -390, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="w-[min(92vw,420px)] bg-[#F7F8F3] text-[#003900] rounded-b-[28px] shadow-[0_24px_56px_rgba(0,30,0,0.34)] overflow-hidden"
            >
              <ul className="px-6 pt-5 pb-6 flex flex-col">
                {visibleItems.map((item) => {
                  const isActive =
                    currentRoute === item.route ||
                    (item.route === '/products' && currentRoute.startsWith('/products/'));
                  const showPreview =
                    hoveredRoute === item.route || (!hoveredRoute && item.route === '/about');
                  return (
                    <li
                      key={item.route}
                      className="border-t-2 border-dotted border-[#003900]/45 first:border-t-2"
                    >
                      <button
                        type="button"
                        onClick={() => handleLinkClick(item.route)}
                        onMouseEnter={() => {
                          setHoveredRoute(item.route);
                          soundEngine.playPop(340);
                        }}
                        onMouseLeave={() => setHoveredRoute(null)}
                        className="group w-full py-3.5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-[#003900] rounded-lg cursor-pointer"
                      >
                        <span className="flex items-center gap-3.5">
                          <span
                            className={`w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[#003900]/15 shadow-sm transition-all duration-300 ${
                              showPreview
                                ? 'opacity-100 scale-100 rotate-[-4deg]'
                                : 'opacity-0 scale-75 w-0 -mr-3.5'
                            }`}
                          >
                            <img
                              src={item.preview}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </span>
                          <span
                            className={`font-display text-4xl sm:text-[42px] font-black tracking-tight leading-none uppercase transition-colors ${
                              isActive ? 'text-[#206600]' : 'text-[#003900]'
                            }`}
                          >
                            <SplitText text={item.label} />
                          </span>
                        </span>

                        <span className="w-8 h-8 rounded-full bg-[#B6FE00] text-[#003900] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-12">
                          <ArrowUpRight className="w-4 h-4 stroke-[2.6]" />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hanging PULL ME Masking Tape Tab (supports BOTH click AND elastic downward pointer drag!) */}
        <motion.button
          type="button"
          data-cursor="grab"
          onClick={toggleDrawer}
          onPointerDown={handleTabPointerDown}
          onPointerMove={handleTabPointerMove}
          onPointerUp={handleTabPointerUp}
          onPointerCancel={handleTabPointerUp}
          aria-expanded={isOpen}
          aria-label="PULL ME"
          animate={{ y: pullOffset }}
          whileHover={{ y: pullOffset + 6 }}
          whileTap={{ y: pullOffset + 10 }}
          transition={{ type: 'spring', stiffness: 440, damping: 24 }}
          className="relative w-[112px] pt-5 pb-6 bg-[#F7F8F3] text-[#003900] shadow-[0_10px_24px_rgba(0,30,0,0.22)] cursor-grab active:cursor-grabbing touch-none focus-visible:outline-2 focus-visible:outline-[#B6FE00]"
          style={{
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 75% 84%, 50% 100%, 25% 84%, 0% 100%)',
          }}
        >
          {/* Stretched masking tape header strip revealed as you pull down */}
          {pullOffset > 2 && (
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-full bg-[#F7F8F3] block"
              style={{ height: `${Math.ceil(pullOffset + 8)}px` }}
            />
          )}
          <span
            aria-hidden="true"
            className="block mx-2.5 mb-2 border-t-2 border-dotted border-[#003900]/75"
          />
          <span className="block font-display font-black text-[18px] tracking-tight leading-none uppercase whitespace-nowrap">
            {isOpen ? 'CLOSE' : 'PULL ME'}
          </span>
        </motion.button>
      </nav>

      {/* Bottom-Right Sound Toggle Pill (matches SweetTape tape-ball knob + speaker) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? 'Mute sound' : 'Sound'}
        aria-pressed={soundOn}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#F7F8F3] border border-[#003900]/20 shadow-[0_10px_28px_rgba(0,30,0,0.22)] hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B6FE00]"
      >
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-500 ${
            soundOn ? 'translate-x-0.5 rotate-180' : ''
          }`}
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #f1e6c2 0%, #d9c58e 55%, #b59d63 100%)',
            boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.45)',
          }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#F7F8F3]/85" />
        </span>
        {soundOn ? (
          <Volume2 className="w-4 h-4 text-[#003900]" />
        ) : (
          <VolumeX className="w-4 h-4 text-[#003900]/55" />
        )}
      </button>
    </>
  );
};
