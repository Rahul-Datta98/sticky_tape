import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SweetTapeLogo } from './SweetTapeLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1700);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(doneTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sweet-preloader"
          initial={{ y: 0 }}
          exit={{
            y: '-105%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#B6FE00] crumpled-paper pointer-events-auto"
          aria-label="Loading SweetTape"
        >
          <motion.div
            initial={{ scale: 0.78, rotate: -6, opacity: 0 }}
            animate={{ scale: [0.78, 1.06, 1], rotate: [-6, 2, 0], opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0, transition: { duration: 0.28 } }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <SweetTapeLogo className="w-48 sm:w-56 h-auto drop-shadow-[0_14px_24px_rgba(0,57,0,0.16)]" />
          </motion.div>

          {/* Curved peel skirt at bottom of preloader curtain */}
          <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            className="absolute -bottom-[88px] left-0 w-full h-[90px] fill-[#B6FE00] pointer-events-none"
            aria-hidden="true"
          >
            <path d="M0,0 L1440,0 L1440,12 Q720,96 0,12 Z" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
