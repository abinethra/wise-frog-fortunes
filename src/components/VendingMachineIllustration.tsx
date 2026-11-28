import React, { useState } from 'react';
import type { JournalCategory } from './JournalSpread';

interface VendingMachineIllustrationProps {
  activeCategory: JournalCategory;
}

const CATEGORY_ACCENTS: Record<
  JournalCategory,
  {
    bannerBg: string;
    bannerText: string;
    subLabel: string;
    knobColor: string;
  }
> = {
  fortunes: {
    bannerBg: '#C7B6D1',
    bannerText: '#473226',
    subLabel: 'Mystic Pond Capsules',
    knobColor: '#9782A4',
  },
  quests: {
    bannerBg: '#9AB388',
    bannerText: '#473226',
    subLabel: 'Errands & Woodland Tasks',
    knobColor: '#6E885D',
  },
  compliments: {
    bannerBg: '#F3C7D0',
    bannerText: '#473226',
    subLabel: 'Sweet Encouragements',
    knobColor: '#B84759',
  },
};

export const VendingMachineIllustration: React.FC<VendingMachineIllustrationProps> = ({
  activeCategory,
}) => {
  const theme = CATEGORY_ACCENTS[activeCategory];
  const [crankAngle, setCrankAngle] = useState(0);

  const handleTurnCrank = () => {
    setCrankAngle((prev) => prev + 90);
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hand-drawn SVG vending machine with Wise Frog perched on top */}
      <div className="relative w-full max-w-[330px] mx-auto select-none">
        <svg
          viewBox="0 0 320 390"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Illustration of The Wise Frog's Fortune Machine"
          className="w-full h-auto drop-shadow-[3px_4px_0px_rgba(71,50,38,0.16)]"
        >
          {/* Decorative trailing vines behind machine */}
          <path
            d="M44 220 C24 212, 20 188, 36 176"
            stroke="#473226"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M36 176 C28 168, 32 155, 42 158"
            stroke="#473226"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse cx="27" cy="196" rx="7" ry="4" transform="rotate(-25 27 196)" fill="#9AB388" stroke="#473226" strokeWidth="1.4" />
          <path
            d="M276 232 C296 224, 300 198, 284 185"
            stroke="#473226"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cx="292" cy="206" rx="7" ry="4" transform="rotate(24 292 206)" fill="#C6D7B7" stroke="#473226" strokeWidth="1.4" />

          {/* Machine Feet */}
          <path
            d="M78 352 L72 370 C71 374, 76 376, 86 376 L102 376 C106 376, 108 372, 106 367 L102 352 Z"
            fill="#7D5B47"
            stroke="#473226"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M242 352 L248 370 C249 374, 244 376, 234 376 L218 376 C214 376, 212 372, 214 367 L218 352 Z"
            fill="#7D5B47"
            stroke="#473226"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Lower Cabinet Body */}
          <path
            d="M62 214 L258 214 C264 214, 267 219, 266 226 L256 346 C255 352, 250 356, 243 356 L77 356 C70 356, 65 352, 64 346 L54 226 C53 219, 56 214, 62 214 Z"
            fill="#F3C7D0"
            stroke="#473226"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />

          {/* Subtle Gingham Accent Band across mid cabinet */}
          <rect
            x="64"
            y="224"
            width="192"
            height="34"
            rx="6"
            fill={theme.bannerBg}
            stroke="#473226"
            strokeWidth="2"
          />
          <line x1="74" y1="230" x2="246" y2="230" stroke="#473226" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
          <line x1="74" y1="252" x2="246" y2="252" stroke="#473226" strokeWidth="1" strokeDasharray="3 4" opacity="0.45" />
          <text
            x="160"
            y="246"
            textAnchor="middle"
            fill={theme.bannerText}
            style={{ fontFamily: '"IM Fell English", Georgia, serif', fontSize: '15px' }}
          >
            {theme.subLabel}
          </text>

          {/* Upper Glass Dome Housing */}
          <path
            d="M66 214 L66 132 C66 84, 108 58, 160 58 C212 58, 254 84, 254 132 L254 214 Z"
            fill="#F6EEDC"
            stroke="#473226"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />

          {/* Inner Glass Window Tint & Specular Highlight */}
          <path
            d="M78 206 L78 134 C78 93, 114 70, 160 70 C206 70, 242 93, 242 134 L242 206 Z"
            fill="#EFE9F4"
            stroke="#473226"
            strokeWidth="2"
          />
          <path
            d="M92 126 C95 100, 114 84, 140 80"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.75"
          />
          <circle cx="89" cy="138" r="2.2" fill="#FFFFFF" opacity="0.8" />

          {/* Assorted Gachapon Capsules inside the dome */}
          {/* Back row capsules */}
          <g>
            <circle cx="115" cy="186" r="18" fill="#C6D7B7" stroke="#473226" strokeWidth="2" />
            <path d="M97 186 A18 18 0 0 0 133 186 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />

            <circle cx="160" cy="184" r="19" fill="#C7B6D1" stroke="#473226" strokeWidth="2" />
            <path d="M141 184 A19 19 0 0 0 179 184 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />

            <circle cx="206" cy="187" r="18" fill="#F3C7D0" stroke="#473226" strokeWidth="2" />
            <path d="M188 187 A18 18 0 0 0 224 187 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
          </g>
          {/* Mid row capsules */}
          <g>
            <circle cx="136" cy="158" r="17" fill="#B84759" stroke="#473226" strokeWidth="2" />
            <path d="M119 158 A17 17 0 0 0 153 158 Z" fill="#FAE2E7" stroke="#473226" strokeWidth="1.8" />

            <circle cx="185" cy="159" r="17" fill="#9AB388" stroke="#473226" strokeWidth="2" />
            <path d="M168 159 A17 17 0 0 0 202 159 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
          </g>
          {/* Top capsule */}
          <g>
            <circle cx="160" cy="133" r="16" fill="#F3C7D0" stroke="#473226" strokeWidth="2" />
            <path d="M144 133 A16 16 0 0 0 176 133 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
            <circle cx="155" cy="126" r="2.2" fill="#FFFFFF" opacity="0.8" />
          </g>

          {/* Sage Roof Crown & Scalloped Awning Trim above Glass Dome */}
          <path
            d="M58 106 C64 70, 108 46, 160 46 C212 46, 256 70, 262 106 Z"
            fill="#9AB388"
            stroke="#473226"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Scalloped border */}
          <path
            d="M58 106 Q71 116 84 106 Q97 116 110 106 Q123 116 136 106 Q149 116 160 106 Q173 116 186 106 Q199 116 212 106 Q225 116 238 106 Q251 116 262 106"
            fill="#9AB388"
            stroke="#473226"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Original Wise Frog Character perched atop the machine */}
          <g transform="translate(160, 42)">
            {/* Back feet tucked onto dome crown */}
            <ellipse cx="-24" cy="12" rx="11" ry="5" fill="#6E885D" stroke="#473226" strokeWidth="2.2" />
            <ellipse cx="24" cy="12" rx="11" ry="5" fill="#6E885D" stroke="#473226" strokeWidth="2.2" />

            {/* Plump frog body */}
            <path
              d="M-28 8 C-32 -12, -18 -24, 0 -24 C18 -24, 32 -12, 28 8 C24 16, -24 16, -28 8 Z"
              fill="#9AB388"
              stroke="#473226"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Cream belly patch */}
            <ellipse cx="0" cy="4" rx="17" ry="10" fill="#F6EEDC" stroke="#473226" strokeWidth="1.6" />

            {/* Frog eye bumps */}
            <circle cx="-13" cy="-24" r="9.5" fill="#9AB388" stroke="#473226" strokeWidth="2.3" />
            <circle cx="13" cy="-24" r="9.5" fill="#9AB388" stroke="#473226" strokeWidth="2.3" />
            {/* Eyes */}
            <circle cx="-13" cy="-24" r="5" fill="#F6EEDC" stroke="#473226" strokeWidth="1.6" />
            <circle cx="13" cy="-24" r="5" fill="#F6EEDC" stroke="#473226" strokeWidth="1.6" />
            <circle cx="-12.5" cy="-24" r="2.2" fill="#473226" />
            <circle cx="12.5" cy="-24" r="2.2" fill="#473226" />

            {/* Tiny Wise Brass Spectacles */}
            <circle cx="-13" cy="-24" r="7.5" fill="none" stroke="#B84759" strokeWidth="1.6" />
            <circle cx="13" cy="-24" r="7.5" fill="none" stroke="#B84759" strokeWidth="1.6" />
            <line x1="-5.5" y1="-24" x2="5.5" y2="-24" stroke="#B84759" strokeWidth="1.6" />

            {/* Rosy cheeks & gentle wise smile */}
            <ellipse cx="-18" cy="-12" rx="3.8" ry="2.2" fill="#F3C7D0" />
            <ellipse cx="18" cy="-12" rx="3.8" ry="2.2" fill="#F3C7D0" />
            <path d="M-8 -11 Q0 -6 8 -11" stroke="#473226" strokeWidth="1.8" strokeLinecap="round" fill="none" />

            {/* Miniature Lily-pad Beret / Wizard Cap */}
            <path
              d="M-12 -32 C-10 -41, 8 -41, 13 -31 Z"
              fill="#C7B6D1"
              stroke="#473226"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <ellipse cx="0" cy="-31" rx="16" ry="3.5" fill="#C7B6D1" stroke="#473226" strokeWidth="1.8" />
            <circle cx="2" cy="-40" r="2.4" fill="#B84759" stroke="#473226" strokeWidth="1.2" />

            {/* Front little paws resting on belly */}
            <path d="M-16 0 C-12 6, -7 7, -6 2" stroke="#473226" strokeWidth="2" strokeLinecap="round" />
            <path d="M16 0 C12 6, 7 7, 6 2" stroke="#473226" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Control Panel: Coin Slot + Turn Dial */}
          {/* Coin Slot Plate */}
          <rect x="82" y="274" width="44" height="58" rx="7" fill="#F6EEDC" stroke="#473226" strokeWidth="2.2" />
          <rect x="101" y="284" width="6" height="24" rx="2.5" fill="#473226" />
          <circle cx="104" cy="319" r="4.5" fill="#B84759" stroke="#473226" strokeWidth="1.5" />

          {/* Central Turn Crank / Dial */}
          <circle cx="160" cy="296" r="24" fill="#F6EEDC" stroke="#473226" strokeWidth="2.4" />
          <circle cx="160" cy="296" r="18" fill={theme.knobColor} stroke="#473226" strokeWidth="2" />
          {/* Crank handle bar */}
          <g
            style={{
              transform: `rotate(${crankAngle}deg)`,
              transformOrigin: '160px 296px',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <rect x="142" y="291" width="36" height="10" rx="5" fill="#F6EEDC" stroke="#473226" strokeWidth="2" />
          </g>

          {/* Right Delivery Chute */}
          <rect x="196" y="274" width="46" height="58" rx="8" fill="#5C4030" stroke="#473226" strokeWidth="2.2" />
          {/* Scalloped little flap over chute */}
          <path
            d="M198 276 L240 276 L240 296 Q229 302 219 296 Q209 302 198 296 Z"
            fill="#C7B6D1"
            stroke="#473226"
            strokeWidth="1.8"
          />
          {/* Peek of a waiting capsule inside chute */}
          <circle cx="219" cy="318" r="9" fill="#F3C7D0" stroke="#473226" strokeWidth="1.6" />
        </svg>
      </div>

      {/* Layout slot for future machine controls */}
      <div className="mt-2 w-full max-w-[300px] flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={handleTurnCrank}
          className="w-full py-2.5 px-5 bg-[#B84759] hover:bg-[#9E3748] active:translate-y-0.5 text-[#F6EEDC] font-display text-lg tracking-wide hand-drawn-card transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#473226] cursor-pointer whitespace-nowrap"
        >
          Turn the Crank
        </button>
        <p className="text-sm text-[#705545] text-center">
          Insert a pond pebble &middot; Turn for a fresh capsule
        </p>
      </div>
    </div>
  );
};
