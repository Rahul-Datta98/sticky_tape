import React, { useId } from 'react';
import type { TapeProduct } from '../data/tapes';

interface TapeRollGraphicProps {
  tape: TapeProduct;
  size?: number;
  className?: string;
  show3DDepth?: boolean;
  overrideOuter?: string;
  overrideFace?: string;
  overrideFooter?: string;
}

/**
 * High-precision SVG rendering of the signature circular SweetTape Malaysia retail roll,
 * complete with concentric coil rim, hang-slot cutout, curved text paths, barcode, and optional 3D depth.
 */
export const TapeRollGraphic: React.FC<TapeRollGraphicProps> = ({
  tape,
  size = 280,
  className = '',
  show3DDepth = false,
  overrideOuter,
  overrideFace,
  overrideFooter,
}) => {
  const uid = useId().replace(/:/g, '');
  const outerColor = overrideOuter || tape.colors.rollOuter;
  const faceColor = overrideFace || tape.colors.rollFace;
  const inkColor = tape.colors.rollInk;
  const footerText = overrideFooter || tape.rollFooter;

  const isLongTitle = tape.rollTitleLines[0].length > 9;

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Optional 3D cylindrical roll thickness behind face (used in Hero) */}
      {show3DDepth && (
        <svg
          viewBox="0 0 380 340"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`cyl-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d9dfbe" />
              <stop offset="35%" stopColor="#bcc49f" />
              <stop offset="68%" stopColor="#e5e8d1" />
              <stop offset="100%" stopColor="#9aa37b" />
            </linearGradient>
            <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.42)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </radialGradient>
          </defs>
          <ellipse cx="170" cy="316" rx="145" ry="22" fill={`url(#shadow-${uid})`} />
          {/* Cylindrical translucent tape body */}
          <path
            d="M 150 22 C 62 22 8 88 8 170 C 8 252 62 318 150 318 L 210 318 C 292 318 352 252 352 170 C 352 88 292 22 210 22 Z"
            fill={`url(#cyl-${uid})`}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="2"
          />
          {/* Subtle inner cardboard core shadow showing through translucent film */}
          <ellipse cx="118" cy="170" rx="54" ry="86" fill="rgba(120,126,95,0.28)" />
          <ellipse cx="105" cy="170" rx="34" ry="62" fill="rgba(0,57,0,0.16)" />
        </svg>
      )}

      <svg
        viewBox="0 0 320 320"
        className={`relative z-10 w-full h-full drop-shadow-[0_18px_28px_rgba(0,0,0,0.25)] ${
          show3DDepth ? 'translate-x-[12%]' : ''
        }`}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`rim-${uid}`} cx="32%" cy="24%" r="75%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="45%" stopColor={outerColor} stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.24" />
          </radialGradient>
          <radialGradient id={`face-${uid}`} cx="38%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
          </radialGradient>
          {/* Upper left circular text path */}
          <path id={`topLeft-${uid}`} d="M 52 162 A 108 108 0 0 1 134 55" />
          {/* Upper right circular text path */}
          <path id={`topRight-${uid}`} d="M 188 55 A 108 108 0 0 1 268 164" />
          {/* Bottom inner tagline arc */}
          <path id={`bottomNote-${uid}`} d="M 64 196 A 100 100 0 0 0 256 196" />
          {/* Bottom outer ring footer arc centered in outer rim */}
          <path id={`bottomRing-${uid}`} d="M 28 210 A 145 145 0 0 0 292 210" />
        </defs>

        {/* Outer tape coil circle */}
        <circle cx="160" cy="160" r="154" fill={outerColor} />
        <circle cx="160" cy="160" r="154" fill={`url(#rim-${uid})`} />
        {/* Concentric tape layer subtle lines */}
        <circle cx="160" cy="160" r="147" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <circle cx="160" cy="160" r="139" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />

        {/* Inner printed label face */}
        <circle cx="160" cy="160" r="126" fill={faceColor} />
        <circle cx="160" cy="160" r="126" fill={`url(#face-${uid})`} />

        {/* Characteristic SweetTape kidney-shaped hang-slot cutout */}
        <path
          d="M 134 62 C 134 51 146 47 160 47 C 174 47 186 51 186 62 C 186 69 180 73 173 70 C 168 68 165 65 160 65 C 155 65 152 68 147 70 C 140 73 134 69 134 62 Z"
          fill="#003900"
          fillOpacity="0.88"
        />
        <path
          d="M 137 61 C 137 53 147 50 160 50 C 173 50 183 53 183 61"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Curved perimeter specs */}
        <text
          fill={inkColor}
          fontSize="10.5"
          fontWeight="800"
          fontFamily="'Barlow Condensed', sans-serif"
          letterSpacing="0.8"
        >
          <textPath href={`#topLeft-${uid}`} startOffset="12%">
            MADE IN MALAYSIA
          </textPath>
        </text>
        <text
          fill={inkColor}
          fontSize="10.2"
          fontWeight="800"
          fontFamily="'Barlow Condensed', sans-serif"
          letterSpacing="0.6"
        >
          <textPath href={`#topRight-${uid}`} startOffset="6%">
            {tape.rollSpec}
          </textPath>
        </text>

        {/* Mini SweetTape badge emblem */}
        <g transform="translate(126, 78) scale(0.36)">
          <path
            d="M84.5 1.6C112.5 -1.3 138.3 6.2 154.4 19.8C156.2 21.4 158.6 22.1 161 21.9L171.2 20.8C173.2 20.6 174.8 22.5 174.3 24.5L169 45.8C168.2 48.9 168.5 52.2 169.7 55.1L179.6 75.5C180.5 77.3 179.3 79.5 177.2 79.7L167.1 80.7C164.9 81 162.8 82 161.4 83.7C148.1 100.7 124.4 113.3 96.4 116.2C68.3 119.1 42.6 111.6 26.5 98C24.5 96.5 22.4 95.8 20.3 95.9L9.7 97C7.7 97.2 6.1 95.3 6.6 93.4L11.9 72.1C12.7 68.9 12.4 65.7 11.2 62.7L1.3 42.4C0.4 40.5 1.6 38.4 3.6 38.2L13.8 37.1C16 36.9 18.1 35.8 19.5 34.1C32.8 17.1 56.5 4.5 84.5 1.6Z"
            fill="#003900"
          />
          <text
            x="92"
            y="58"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="'Barlow Condensed', sans-serif"
            fontWeight="900"
            fontSize="36"
            transform="rotate(-6 92 58)"
          >
            SWEET
          </text>
          <text
            x="94"
            y="91"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="'Barlow Condensed', sans-serif"
            fontWeight="900"
            fontSize="36"
            transform="rotate(-6 94 91)"
          >
            TAPE
          </text>
        </g>

        {/* Main bold stacked tape title */}
        <text
          x="160"
          y={isLongTitle ? '156' : '162'}
          textAnchor="middle"
          fill={inkColor}
          fontFamily="'Barlow Condensed', sans-serif"
          fontWeight="900"
          fontSize={isLongTitle ? '33' : '44'}
          letterSpacing="-0.5"
        >
          {tape.rollTitleLines[0]}
        </text>
        <text
          x="160"
          y={isLongTitle ? '186' : '198'}
          textAnchor="middle"
          fill={inkColor}
          fontFamily="'Barlow Condensed', sans-serif"
          fontWeight="900"
          fontSize={isLongTitle ? '31' : '42'}
          letterSpacing="-0.5"
        >
          {tape.rollTitleLines[1]}
        </text>

        {/* Crisp mini retail barcode */}
        <g transform="translate(128, 206)">
          <rect x="0" y="0" width="64" height="30" rx="2" fill="#ffffff" fillOpacity="0.92" />
          {[4, 7, 11, 13, 17, 21, 24, 27, 32, 35, 39, 41, 45, 49, 53, 56, 59].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y="3"
              width={idx % 3 === 0 ? 2.4 : 1.2}
              height="18"
              fill="#111111"
            />
          ))}
          <text
            x="32"
            y="27.5"
            textAnchor="middle"
            fill="#111111"
            fontSize="6.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            9 555616 104198
          </text>
        </g>

        {/* Bottom curved tagline */}
        <text
          fill={inkColor}
          fontSize="8.8"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', sans-serif"
          textAnchor="middle"
        >
          <textPath href={`#bottomNote-${uid}`} startOffset="50%">
            {tape.rollBottomNote}
          </textPath>
        </text>

        {/* Bottom outer ring category footer */}
        <text
          fill={tape.colors.rollFooterColor}
          fontSize="19"
          fontWeight="900"
          fontFamily="'Barlow Condensed', sans-serif"
          letterSpacing="1"
          textAnchor="middle"
        >
          <textPath href={`#bottomRing-${uid}`} startOffset="50%">
            {footerText}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
