import React from 'react';
import type { JournalCategory } from '../data/frogCapsules';

export type JournalTab = JournalCategory | 'collection';
export type DispensePhase = 'idle' | 'wiggling' | 'dropping' | 'opening' | 'unfolding';

interface VendingMachineIllustrationProps {
  activeTab: JournalTab;
  dispensePhase: DispensePhase;
  hasDispensedOnce: boolean;
  savedCount: number;
  onDispense: () => void;
}

const CATEGORY_COPY: Record<
  JournalTab,
  {
    speech: string;
    machineTag: string;
    awningBg: string;
    capsuleTopBg: string;
  }
> = {
  fortunes: {
    speech: 'Drop in a pebble and press the berry button for a pond fortune!',
    machineTag: 'Pond Fortunes',
    awningBg: '#9AB388',
    capsuleTopBg: '#C7B6D1',
  },
  quests: {
    speech: 'Ready for a gentle errand? Press the berry button for a quest!',
    machineTag: 'Side Quests',
    awningBg: '#C7B6D1',
    capsuleTopBg: '#9AB388',
  },
  compliments: {
    speech: 'Need a warm pick-me-up? Press the berry button, dear friend!',
    machineTag: 'Kind Words',
    awningBg: '#F3C7D0',
    capsuleTopBg: '#F3C7D0',
  },
  collection: {
    speech: 'What a lovely sticker album! Pick a capsule tab above to draw more.',
    machineTag: 'Sticker Album',
    awningBg: '#EBDDC0',
    capsuleTopBg: '#C7B6D1',
  },
};

export const VendingMachineIllustration: React.FC<VendingMachineIllustrationProps> = ({
  activeTab,
  dispensePhase,
  hasDispensedOnce,
  savedCount,
  onDispense,
}) => {
  const copy = CATEGORY_COPY[activeTab];
  const isCollectionTab = activeTab === 'collection';
  const isDispensing = dispensePhase !== 'idle';
  const isButtonDisabled = isDispensing || isCollectionTab;

  const getSpeechText = () => {
    if (dispensePhase === 'wiggling') return 'Ooh, look! The capsules are wiggling inside!';
    if (dispensePhase === 'dropping') return 'Plop! Down into the tray it goes...';
    if (dispensePhase === 'opening') return 'Pop! Let us see what is tucked inside!';
    if (dispensePhase === 'unfolding') return 'Here comes your paper note on the right page!';
    if (isCollectionTab) {
      return savedCount === 0
        ? 'Your sticker book is ready! Pick Fortunes, Quests, or Compliments to begin.'
        : `Hoo-hoo! You have ${savedCount} cozy ${savedCount === 1 ? 'sticker' : 'stickers'} saved in your album!`;
    }
    return copy.speech;
  };

  const showTrayCapsule =
    dispensePhase === 'dropping' ||
    dispensePhase === 'opening' ||
    dispensePhase === 'unfolding' ||
    hasDispensedOnce;

  const isCapsuleOpen = dispensePhase === 'opening' || dispensePhase === 'unfolding';
  const isFrogBouncing = dispensePhase === 'wiggling' || dispensePhase === 'opening';

  return (
    <div className="w-full flex flex-col items-center">
      {/* Side-by-side scene: Storybook Vending Machine (left) + Wise Frog & Speech Bubble (right) */}
      <div className="w-full max-w-[430px] mx-auto flex items-end justify-center gap-1.5 sm:gap-3 pt-2 pb-1">
        {/* ================= STORYBOOK VENDING MACHINE ================= */}
        <div className="relative w-[56%] max-w-[245px] min-w-0 shrink select-none">
          {/* Scalloped Storybook Roof & Crest */}
          <div
            className="relative z-10 mx-1.5 sm:mx-2 px-2 sm:px-3 py-1 sm:py-1.5 border-[2.5px] border-[#473226] rounded-t-2xl text-center shadow-[0_2px_0_rgba(71,50,38,0.12)]"
            style={{ backgroundColor: copy.awningBg }}
          >
            <span className="font-display text-xs sm:text-base text-[#473226] tracking-wide whitespace-nowrap">
              {copy.machineTag}
            </span>
          </div>

          {/* Main Machine Cabinet */}
          <div className="relative bg-[#F3C7D0] border-[2.5px] border-[#473226] rounded-2xl p-2 sm:p-3 shadow-[4px_5px_0px_rgba(71,50,38,0.18)]">
            {/* Tiny Botanical Vine Accent on Top-Left of Machine */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 w-8 h-8 z-20"
            >
              <path
                d="M6 28 C5 15, 13 7, 27 7"
                stroke="#473226"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <ellipse
                cx="12"
                cy="14"
                rx="5"
                ry="2.8"
                transform="rotate(-35 12 14)"
                fill="#9AB388"
                stroke="#473226"
                strokeWidth="1.4"
              />
              <circle cx="22" cy="8" r="3" fill="#F6EEDC" stroke="#473226" strokeWidth="1.3" />
              <circle cx="22" cy="8" r="1.2" fill="#B84759" />
            </svg>

            {/* Glass Display Window with Colorful Capsules */}
            <div className="relative bg-[#EFE9F4] border-2 border-[#473226] rounded-xl overflow-hidden shadow-[inset_0_2px_0_rgba(71,50,38,0.1)]">
              <svg
                viewBox="0 0 180 132"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Glass window filled with colorful capsules"
                className="w-full h-auto block"
              >
                {/* Soft interior shelf shadow */}
                <rect x="0" y="114" width="180" height="18" fill="#DFD3E8" />
                <line x1="0" y1="114" x2="180" y2="114" stroke="#473226" strokeWidth="1.4" opacity="0.25" />

                {/* Capsule pile (wiggles gently when dispensing) */}
                <g>
                  {/* Back Row Capsules */}
                  <g className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}>
                    <g>
                      <circle cx="32" cy="103" r="18" fill="#9AB388" stroke="#473226" strokeWidth="2" />
                      <path d="M14 103 A18 18 0 0 0 50 103 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="26" cy="94" r="2.2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                    <g>
                      <circle cx="71" cy="105" r="18" fill="#C7B6D1" stroke="#473226" strokeWidth="2" />
                      <path d="M53 105 A18 18 0 0 0 89 105 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="65" cy="96" r="2.2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                    <g>
                      <circle cx="110" cy="104" r="18" fill="#B84759" stroke="#473226" strokeWidth="2" />
                      <path d="M92 104 A18 18 0 0 0 128 104 Z" fill="#FAE2E7" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="104" cy="95" r="2.2" fill="#FFFFFF" opacity="0.75" />
                    </g>
                    <g>
                      <circle cx="148" cy="103" r="18" fill="#F3C7D0" stroke="#473226" strokeWidth="2" />
                      <path d="M130 103 A18 18 0 0 0 166 103 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="142" cy="94" r="2.2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                  </g>

                  {/* Middle Row Capsules */}
                  <g
                    className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}
                    style={{ animationDelay: '70ms' }}
                  >
                    <g>
                      <circle cx="51" cy="75" r="17" fill="#F3C7D0" stroke="#473226" strokeWidth="2" />
                      <path d="M34 75 A17 17 0 0 0 68 75 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="46" cy="67" r="2" fill="#FFFFFF" opacity="0.85" />
                    </g>
                    <g>
                      <circle cx="91" cy="76" r="17" fill="#C6D7B7" stroke="#473226" strokeWidth="2" />
                      <path d="M74 76 A17 17 0 0 0 108 76 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="86" cy="68" r="2" fill="#FFFFFF" opacity="0.85" />
                    </g>
                    <g>
                      <circle cx="131" cy="75" r="17" fill="#C7B6D1" stroke="#473226" strokeWidth="2" />
                      <path d="M114 75 A17 17 0 0 0 148 75 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="126" cy="67" r="2" fill="#FFFFFF" opacity="0.85" />
                    </g>
                  </g>

                  {/* Top Row Capsules */}
                  <g
                    className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}
                    style={{ animationDelay: '130ms' }}
                  >
                    <g>
                      <circle cx="71" cy="48" r="16" fill="#B84759" stroke="#473226" strokeWidth="2" />
                      <path d="M55 48 A16 16 0 0 0 87 48 Z" fill="#FAE2E7" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="66" cy="40" r="2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                    <g>
                      <circle cx="111" cy="49" r="16" fill="#9AB388" stroke="#473226" strokeWidth="2" />
                      <path d="M95 49 A16 16 0 0 0 127 49 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.8" />
                      <circle cx="106" cy="41" r="2" fill="#FFFFFF" opacity="0.8" />
                    </g>
                  </g>
                </g>

                {/* Glass reflection streaks */}
                <path
                  d="M16 32 L38 10 M16 50 L54 12"
                  stroke="#FFFFFF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                <path
                  d="M158 24 L166 16"
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.6"
                />
              </svg>
            </div>

            {/* Control Panel: Coin Slot + Big Berry-Red Button */}
            <div className="mt-2 sm:mt-2.5 bg-[#F6EEDC] border-2 border-[#473226] rounded-xl px-2 sm:px-3 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2">
              {/* Coin Slot */}
              <div className="flex flex-col items-center gap-1" aria-label="Coin slot">
                <div className="w-8 h-10 sm:w-10 sm:h-12 bg-[#EBDDC0] border-2 border-[#473226] rounded-lg flex flex-col items-center justify-center gap-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
                  <span className="w-1.5 h-4 sm:h-5 rounded-full bg-[#473226]" />
                  <span className="w-2 h-2 rounded-full bg-[#9AB388] border border-[#473226]" />
                </div>
                <span className="text-[11px] leading-none text-[#5C4030]">Coin</span>
              </div>

              {/* Big Berry-Red Dispense Button */}
              <div className="flex-1 flex flex-col items-center gap-1">
                <button
                  type="button"
                  onClick={onDispense}
                  disabled={isButtonDisabled}
                  aria-busy={isDispensing}
                  aria-label={
                    isDispensing
                      ? 'Dispensing capsule, please wait'
                      : isCollectionTab
                        ? 'Select Fortunes, Side Quests, or Compliments to dispense'
                        : 'Dispense from the big berry-red button'
                  }
                  className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#B84759] border-[2.5px] border-[#473226] transition-all duration-100 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#473226] ${
                    isButtonDisabled
                      ? 'translate-y-1 shadow-[0_1px_0_#473226] opacity-70 cursor-not-allowed'
                      : 'hover:bg-[#A63A4C] shadow-[0_4px_0_#473226] active:translate-y-1 active:shadow-[0_1px_0_#473226] cursor-pointer'
                  }`}
                >
                  {/* Inner button ring & specular shine */}
                  <span className="w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-[#FAE2E7]/45 flex items-start justify-start p-1 sm:p-1.5">
                    <span className="w-2.5 sm:w-3 h-1 sm:h-1.5 rounded-full bg-[#FAE2E7]/75 -rotate-25" />
                  </span>
                </button>
                <span className="text-[11px] leading-none text-[#473226] whitespace-nowrap">
                  {isDispensing ? 'Working...' : isCollectionTab ? 'Pick Tab' : 'Press'}
                </span>
              </div>
            </div>

            {/* Bottom Output Tray */}
            <div className="relative mt-2.5 bg-[#5C4030] border-2 border-[#473226] rounded-xl overflow-visible">
              {/* Scalloped lilac tray flap */}
              <svg
                viewBox="0 0 180 22"
                fill="none"
                aria-hidden="true"
                className="w-full h-auto block rounded-t-[9px]"
              >
                <path
                  d="M0 0 H180 V13 Q165 21 150 13 Q135 21 120 13 Q105 21 90 13 Q75 21 60 13 Q45 21 30 13 Q15 21 0 13 Z"
                  fill="#C7B6D1"
                  stroke="#473226"
                  strokeWidth="2"
                />
              </svg>

              {/* Recessed tray shelf with animated dropping & opening capsule */}
              <div className="relative px-2.5 sm:px-3 pb-2 pt-0.5 flex items-center justify-between min-h-[34px]">
                <span className="text-[11px] text-[#F6EEDC] tracking-wide">
                  Output Tray
                </span>

                <div className="relative w-12 h-8 flex items-center justify-end">
                  {/* Sparkles popping above the open capsule */}
                  {dispensePhase === 'opening' && (
                    <svg
                      viewBox="0 0 46 24"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-5 -right-1 w-12 h-7 animate-sparkle-pop"
                    >
                      <path
                        d="M11 4 L12.5 8 L16.5 9.5 L12.5 11 L11 15 L9.5 11 L5.5 9.5 L9.5 8 Z"
                        fill="#F6EEDC"
                        stroke="#473226"
                        strokeWidth="1"
                      />
                      <path
                        d="M28 2 L29.2 5.2 L32.4 6.4 L29.2 7.6 L28 10.8 L26.8 7.6 L23.6 6.4 L26.8 5.2 Z"
                        fill="#F3C7D0"
                        stroke="#473226"
                        strokeWidth="1"
                      />
                      <circle cx="38" cy="14" r="2.2" fill="#C6D7B7" stroke="#473226" strokeWidth="0.9" />
                    </svg>
                  )}

                  {showTrayCapsule ? (
                    <svg
                      viewBox="0 0 36 32"
                      fill="none"
                      aria-hidden="true"
                      className={`w-9 h-8 overflow-visible ${
                        dispensePhase === 'dropping' ? 'animate-capsule-drop' : ''
                      }`}
                    >
                      {/* Bottom cream capsule half */}
                      <path
                        d="M8.5 18 A9.5 9.5 0 0 0 27.5 18 Z"
                        fill="#F6EEDC"
                        stroke="#473226"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                      {/* Top tinted capsule half (tilts open on 'opening'/'unfolding') */}
                      <g className={isCapsuleOpen ? 'animate-capsule-lid-open' : ''}>
                        <path
                          d="M8.5 18 A9.5 9.5 0 0 1 27.5 18 Z"
                          fill={copy.capsuleTopBg}
                          stroke="#473226"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <circle cx="14.5" cy="13.5" r="1.4" fill="#FFFFFF" opacity="0.8" />
                      </g>
                    </svg>
                  ) : (
                    <span className="w-7 h-5 rounded-full border border-dashed border-[#EBDDC0]/35" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Machine Wooden Feet */}
          <div className="flex justify-between px-5 -mt-[2px]">
            <div className="w-7 h-3 bg-[#7D5B47] border-2 border-[#473226] rounded-b-lg" />
            <div className="w-7 h-3 bg-[#7D5B47] border-2 border-[#473226] rounded-b-lg" />
          </div>
        </div>

        {/* ================= WISE FROG BESIDE MACHINE + SPEECH BUBBLE ================= */}
        <div className="relative w-[42%] max-w-[175px] min-w-0 flex flex-col items-center shrink">
          {/* Ambient Twinkling Sparkles around the Wise Frog */}
          <svg
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-14 -left-1 w-4 h-4 z-10 animate-sparkle-twinkle"
          >
            <path
              d="M10 2 L11.8 8.2 L18 10 L11.8 11.8 L10 18 L8.2 11.8 L2 10 L8.2 8.2 Z"
              fill="#F6EEDC"
              stroke="#473226"
              strokeWidth="1.2"
            />
          </svg>
          <svg
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute top-24 right-0 w-3.5 h-3.5 z-10 animate-sparkle-twinkle"
            style={{ animationDelay: '1.1s' }}
          >
            <path
              d="M9 2 L10.5 7.5 L16 9 L10.5 10.5 L9 16 L7.5 10.5 L2 9 L7.5 7.5 Z"
              fill="#F3C7D0"
              stroke="#473226"
              strokeWidth="1.1"
            />
          </svg>

          {/* Speech Bubble above the Frog */}
          <div className="relative z-20 mb-2.5 w-full bg-[#FCF8EE] border-2 border-[#473226] rounded-2xl px-2.5 py-2 shadow-[2px_3px_0px_rgba(71,50,38,0.15)]">
            <p className="text-xs sm:text-[13px] leading-snug text-[#473226] text-center">
              {getSpeechText()}
            </p>
            {/* Hand-drawn speech bubble tail pointing down-center toward frog */}
            <svg
              viewBox="0 0 22 14"
              fill="none"
              aria-hidden="true"
              className="absolute -bottom-[12px] left-1/2 -translate-x-1/2 w-5 h-3.5"
            >
              <path
                d="M2 0 L11 12 L20 0"
                fill="#FCF8EE"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <line x1="3" y1="0" x2="19" y2="0" stroke="#FCF8EE" strokeWidth="3" />
            </svg>
          </div>

          {/* Original Cute Wise Frog SVG with Tiny Round Glasses & Lilac Wizard Cape */}
          <svg
            viewBox="0 0 165 185"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Cute wise frog wearing tiny round glasses and a lilac wizard cape"
            className="w-full h-auto max-w-[160px] select-none drop-shadow-[2px_3px_0px_rgba(71,50,38,0.14)]"
          >
            {/* Soft Mossy Pond Mound underneath Frog */}
            <ellipse
              cx="84"
              cy="168"
              rx="60"
              ry="11"
              fill="#C6D7B7"
              stroke="#473226"
              strokeWidth="2"
            />
            {/* Tiny clover / grass blades */}
            <path d="M36 166 C33 158, 30 156, 27 158" stroke="#473226" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M132 165 C135 158, 138 156, 141 159" stroke="#473226" strokeWidth="1.5" strokeLinecap="round" />

            {/* Frog body & cape group that gently breathes & bounces */}
            <g className={isFrogBouncing ? 'animate-frog-bounce' : 'animate-frog-idle'}>
              {/* Flowing Lilac Wizard Cape (Back & Side Drape) */}
              <path
                d="M46 86 C32 104, 24 134, 26 157 C46 164, 122 164, 142 156 C144 132, 134 102, 118 86 Z"
                fill="#C7B6D1"
                stroke="#473226"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
              {/* Inner Deeper Lilac Cape Lining Fold */}
              <path
                d="M46 86 C42 110, 38 134, 38 158 C48 160, 56 160, 62 158 C58 132, 58 108, 60 88 Z"
                fill="#9782A4"
                stroke="#473226"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M118 86 C122 110, 126 134, 126 158 C116 160, 108 160, 102 158 C106 132, 106 108, 104 88 Z"
                fill="#9782A4"
                stroke="#473226"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Embroidered Cream Stars on Lilac Cape */}
              <path
                d="M39 136 L41 140 L45 141 L41 142 L39 146 L37 142 L33 141 L37 140 Z"
                fill="#F6EEDC"
              />
              <path
                d="M127 132 L128.5 135.5 L132 136.5 L128.5 137.5 L127 141 L125.5 137.5 L122 136.5 L125.5 135.5 Z"
                fill="#F6EEDC"
              />
              <circle cx="34" cy="120" r="1.8" fill="#F6EEDC" />
              <circle cx="131" cy="116" r="1.8" fill="#F6EEDC" />

              {/* Frog Hind Feet tucked on moss */}
              <path
                d="M52 158 C44 158, 39 164, 46 167 C53 169, 64 167, 66 161 Z"
                fill="#6E885D"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M114 158 C122 158, 127 164, 120 167 C113 169, 102 167, 100 161 Z"
                fill="#6E885D"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Plump Sage Frog Body */}
              <path
                d="M48 112 C42 134, 52 159, 83 159 C114 159, 124 134, 118 112 C113 94, 100 84, 83 84 C66 84, 53 94, 48 112 Z"
                fill="#9AB388"
                stroke="#473226"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* Warm Parchment Cream Belly */}
              <ellipse
                cx="83"
                cy="128"
                rx="23"
                ry="22"
                fill="#F6EEDC"
                stroke="#473226"
                strokeWidth="1.8"
              />

              {/* Lilac Wizard Cape Scalloped Collar around Neck */}
              <path
                d="M50 86 Q61 98 72 91 Q83 100 94 91 Q105 98 116 86 C106 78, 60 78, 50 86 Z"
                fill="#C7B6D1"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              {/* Berry-Red Star Clasp at Throat */}
              <circle cx="83" cy="92" r="5" fill="#B84759" stroke="#473226" strokeWidth="1.8" />
              <circle cx="83" cy="92" r="1.6" fill="#FAE2E7" />

              {/* Frog Head */}
              <path
                d="M43 63 C41 44, 58 34, 83 34 C108 34, 125 44, 123 63 C121 80, 105 88, 83 88 C61 88, 45 80, 43 63 Z"
                fill="#9AB388"
                stroke="#473226"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* Frog Eye Bumps */}
              <circle cx="63" cy="36" r="14" fill="#9AB388" stroke="#473226" strokeWidth="2.4" />
              <circle cx="103" cy="36" r="14" fill="#9AB388" stroke="#473226" strokeWidth="2.4" />

              {/* Gentle Wise Eyes with Periodic Blink */}
              <g className="animate-frog-blink">
                <circle cx="63" cy="36" r="7.5" fill="#FCF8EE" stroke="#473226" strokeWidth="1.8" />
                <circle cx="103" cy="36" r="7.5" fill="#FCF8EE" stroke="#473226" strokeWidth="1.8" />
                <circle cx="61.5" cy="36" r="3.6" fill="#473226" />
                <circle cx="101.5" cy="36" r="3.6" fill="#473226" />
                <circle cx="60" cy="34.2" r="1.3" fill="#FFFFFF" />
                <circle cx="100" cy="34.2" r="1.3" fill="#FFFFFF" />
              </g>

              {/* Tiny Round Glasses */}
              <g>
                <circle
                  cx="63"
                  cy="36"
                  r="10.5"
                  fill="rgba(255,255,255,0.18)"
                  stroke="#473226"
                  strokeWidth="2.1"
                />
                <circle
                  cx="103"
                  cy="36"
                  r="10.5"
                  fill="rgba(255,255,255,0.18)"
                  stroke="#473226"
                  strokeWidth="2.1"
                />
                <path d="M73.5 36 Q83 32 92.5 36" stroke="#473226" strokeWidth="2" strokeLinecap="round" />
                <line x1="52.5" y1="36" x2="47" y2="39" stroke="#473226" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="113.5" y1="36" x2="119" y2="39" stroke="#473226" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M57 31 L60 28.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
                <path d="M97 31 L100 28.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
              </g>

              {/* Rosy Pink Cheeks & Cozy Wise Smile */}
              <ellipse cx="55" cy="60" rx="6" ry="3.5" fill="#F3C7D0" />
              <ellipse cx="111" cy="60" rx="6" ry="3.5" fill="#F3C7D0" />
              <path
                d="M70 61 Q83 70 96 61"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="78" cy="52" r="1.3" fill="#473226" />
              <circle cx="88" cy="52" r="1.3" fill="#473226" />

              {/* Left Paw gesturing politely toward the Vending Machine */}
              <path
                d="M55 104 C40 102, 26 98, 22 93 C19 90, 23 86, 27 89 C25 85, 30 83, 33 88 C34 84, 39 85, 38 91 C44 94, 52 96, 58 96"
                fill="#9AB388"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Right Paw resting softly over tummy */}
              <path
                d="M111 106 C115 117, 108 128, 98 126 C92 125, 93 118, 99 118 C103 118, 105 113, 103 107"
                fill="#9AB388"
                stroke="#473226"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Quiet caption below the illustration */}
      <p className="mt-2 text-sm text-[#705545] text-center">
        {isCollectionTab
          ? 'Viewing saved stickers \u00b7 Pick a capsule tab to draw more'
          : 'Insert a pond pebble \u00b7 Press the berry button to dispense'}
      </p>
    </div>
  );
};
