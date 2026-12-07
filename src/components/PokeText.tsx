import React from 'react';

interface PokeTextProps {
  text: string;
  className?: string;
}

/**
 * Playful rubbery letter-poke interaction (inspired by SweetTape's `initPoke`).
 * Hovering over individual giant headline letters squishes and springs them playfully.
 */
export const PokeText: React.FC<PokeTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`inline-flex flex-wrap justify-center ${className}`}>
      {Array.from(text).map((char, idx) =>
        char === ' ' ? (
          <span key={`sp-${idx}`} className="inline-block w-[0.26em]">
            &nbsp;
          </span>
        ) : (
          <span
            key={`${char}-${idx}`}
            className="poke-char inline-block transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:scale-y-110 hover:scale-x-95 cursor-default"
            style={{
              ['--poke-rot' as string]: `${((idx % 2 === 0 ? 1 : -1) * (4 + (idx % 3) * 2))}deg`,
            }}
          >
            {char}
          </span>
        )
      )}
    </span>
  );
};
