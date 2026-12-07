import React from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
}

/**
 * Character-by-character rolling hover text effect matching SweetTape nav and footer links.
 */
export const SplitText: React.FC<SplitTextProps> = ({ text, className = '' }) => {
  return (
    <span className={`split-link ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from(text).map((char, index) => (
          <span
            key={`${char}-${index}`}
            className="split-char"
            style={{ '--i': index } as React.CSSProperties}
            data-char={char === ' ' ? '\u00A0' : char}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};
