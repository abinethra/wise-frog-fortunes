import React, { useEffect, useRef, useState } from 'react';
import type { JournalCategory } from '../data/frogCapsules';

export type JournalTab = JournalCategory | 'collection';
export type DispensePhase = 'idle' | 'wiggling' | 'dropping' | 'opening' | 'unfolding';

interface VendingMachineIllustrationProps {
  activeTab: JournalTab;
  dispensePhase: DispensePhase;
  hasDispensedOnce: boolean;
  savedCount: number;
  prefersReducedMotion?: boolean;
  onDispense: () => void;
}

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const MACHINE_IMG_SRC = `${BASE_URL}images/machine.png`;
const BUTTON_IMG_SRC = `${BASE_URL}images/button.png`;
const FROG_IMG_SRC = `${BASE_URL}images/frog.png`;
const FROG_BLINK_IMG_SRC = `${BASE_URL}images/frog-blink.png`;

const CATEGORY_COPY: Record<
  JournalTab,
  {
    speech: string;
    capsuleTopBg: string;
  }
> = {
  fortunes: {
    speech: 'Drop in a pebble and press the button for a pond fortune!',
    capsuleTopBg: '#C7B6D1',
  },
  quests: {
    speech: 'Ready for a gentle errand? Press the button for a quest!',
    capsuleTopBg: '#9AB388',
  },
  compliments: {
    speech: 'Need a warm pick-me-up? Press the button, dear friend!',
    capsuleTopBg: '#F3C7D0',
  },
  collection: {
    speech: 'What a lovely sticker album! Pick a capsule tab above to draw more.',
    capsuleTopBg: '#C7B6D1',
  },
};

export const VendingMachineIllustration: React.FC<VendingMachineIllustrationProps> = ({
  activeTab,
  dispensePhase,
  hasDispensedOnce,
  savedCount,
  prefersReducedMotion = false,
  onDispense,
}) => {
  const copy = CATEGORY_COPY[activeTab];
  const isCollectionTab = activeTab === 'collection';
  const isDispensing = dispensePhase !== 'idle';
  const isButtonDisabled = isDispensing || isCollectionTab;

  const [isFrogBlinking, setIsFrogBlinking] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isKeyDown, setIsKeyDown] = useState(false);
  const [isPressPulse, setIsPressPulse] = useState(false);
  const [buttonImgError, setButtonImgError] = useState(false);

  const pressTimerRef = useRef<number | null>(null);

  // Swap frog.png and frog-blink.png periodically to animate blinking
  useEffect(() => {
    if (prefersReducedMotion) return;

    let blinkTimeoutId: number | null = null;
    const intervalId = window.setInterval(() => {
      setIsFrogBlinking(true);
      blinkTimeoutId = window.setTimeout(() => {
        setIsFrogBlinking(false);
      }, 170);
    }, 3800);

    return () => {
      window.clearInterval(intervalId);
      if (blinkTimeoutId !== null) {
        window.clearTimeout(blinkTimeoutId);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (pressTimerRef.current !== null) {
        window.clearTimeout(pressTimerRef.current);
      }
    };
  }, []);

  const triggerPressPulse = () => {
    setIsPressPulse(true);
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
    }
    pressTimerRef.current = window.setTimeout(() => {
      setIsPressPulse(false);
      pressTimerRef.current = null;
    }, 200);
  };

  const handleButtonClick = () => {
    if (isButtonDisabled) return;
    triggerPressPulse();
    onDispense();
  };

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
  const isButtonPressed = isPointerDown || isKeyDown || isPressPulse;
  const showFrogBlink = !prefersReducedMotion && isFrogBlinking;

  return (
    <div className="w-full flex flex-col items-center">
      {/* Side-by-side on sm+/desktop (~15% bigger & tighter margins), stacked cleanly on narrow phones */}
      <div className="w-full sm:w-[calc(100%+28px)] sm:-mx-3.5 sm:max-w-[576px] mx-auto flex flex-col sm:flex-row items-center sm:items-end justify-center gap-1 sm:gap-0 pt-0 sm:-mt-2 pb-1 sm:pb-0">
        {/* ================= VENDING MACHINE PNG + LAYERED BUTTON + CODED CAPSULES & TRAY ================= */}
        <div className="relative w-[96%] max-w-[320px] sm:max-w-none sm:w-[65.5%] min-w-0 aspect-square shrink-0 select-none">
          {/* Base Machine PNG (untouched proportions & transparency) */}
          <img
            src={MACHINE_IMG_SRC}
            alt="Storybook fortune vending machine with glass window, coin slot, and output tray"
            draggable={false}
            className="relative z-0 block w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Coded Capsules positioned inside the machine's glass window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-10 overflow-hidden rounded-[6px]"
            style={{
              left: '24.2%',
              top: '11.2%',
              width: '49.4%',
              height: '39.6%',
            }}
          >
            <svg
              viewBox="0 0 180 132"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full block"
            >
              {/* Soft inner bottom shelf tint */}
              <rect x="0" y="116" width="180" height="16" fill="rgba(71,50,38,0.08)" />

              {/* Capsule pile (wiggles gently when dispensing) */}
              <g>
                {/* Back Row Capsules */}
                <g className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}>
                  <g>
                    <circle cx="32" cy="106" r="18" fill="#9AB388" stroke="#473226" strokeWidth="2.2" />
                    <path d="M14 106 A18 18 0 0 0 50 106 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="26" cy="97" r="2.2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                  <g>
                    <circle cx="71" cy="108" r="18" fill="#C7B6D1" stroke="#473226" strokeWidth="2.2" />
                    <path d="M53 108 A18 18 0 0 0 89 108 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="65" cy="99" r="2.2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                  <g>
                    <circle cx="110" cy="107" r="18" fill="#B84759" stroke="#473226" strokeWidth="2.2" />
                    <path d="M92 107 A18 18 0 0 0 128 107 Z" fill="#FAE2E7" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="104" cy="98" r="2.2" fill="#FFFFFF" opacity="0.8" />
                  </g>
                  <g>
                    <circle cx="148" cy="106" r="18" fill="#F3C7D0" stroke="#473226" strokeWidth="2.2" />
                    <path d="M130 106 A18 18 0 0 0 166 106 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="142" cy="97" r="2.2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </g>

                {/* Middle Row Capsules */}
                <g
                  className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}
                  style={{ animationDelay: '70ms' }}
                >
                  <g>
                    <circle cx="51" cy="78" r="17" fill="#F3C7D0" stroke="#473226" strokeWidth="2.2" />
                    <path d="M34 78 A17 17 0 0 0 68 78 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="46" cy="70" r="2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                  <g>
                    <circle cx="91" cy="79" r="17" fill="#C6D7B7" stroke="#473226" strokeWidth="2.2" />
                    <path d="M74 79 A17 17 0 0 0 108 79 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="86" cy="71" r="2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                  <g>
                    <circle cx="131" cy="78" r="17" fill="#C7B6D1" stroke="#473226" strokeWidth="2.2" />
                    <path d="M114 78 A17 17 0 0 0 148 78 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="126" cy="70" r="2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </g>

                {/* Top Row Capsules */}
                <g
                  className={dispensePhase === 'wiggling' ? 'animate-capsule-wiggle' : ''}
                  style={{ animationDelay: '130ms' }}
                >
                  <g>
                    <circle cx="71" cy="51" r="16" fill="#B84759" stroke="#473226" strokeWidth="2.2" />
                    <path d="M55 51 A16 16 0 0 0 87 51 Z" fill="#FAE2E7" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="66" cy="43" r="2" fill="#FFFFFF" opacity="0.8" />
                  </g>
                  <g>
                    <circle cx="111" cy="52" r="16" fill="#9AB388" stroke="#473226" strokeWidth="2.2" />
                    <path d="M95 52 A16 16 0 0 0 127 52 Z" fill="#F6EEDC" stroke="#473226" strokeWidth="1.9" />
                    <circle cx="106" cy="44" r="2" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </g>
              </g>

              {/* Subtle glass reflection streaks */}
              <path
                d="M14 30 L34 10 M14 46 L48 12"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M158 22 L166 14"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
          </div>

          {/* Button PNG layered over machine.png with exact same size and position; only this layer animates on press */}
          {!buttonImgError && (
            <img
              src={BUTTON_IMG_SRC}
              alt=""
              aria-hidden="true"
              draggable={false}
              onError={() => setButtonImgError(true)}
              style={{ transformOrigin: '55.5% 65%' }}
              className={`absolute inset-0 z-20 block w-full h-full object-contain pointer-events-none select-none transition-transform duration-100 ease-out ${
                isButtonPressed && !prefersReducedMotion
                  ? 'translate-y-[1.4%] scale-[0.97]'
                  : 'translate-y-0 scale-100'
              }`}
            />
          )}

          {/* Button-shaped accessible clickable area with full keyboard access */}
          <button
            type="button"
            onClick={handleButtonClick}
            onPointerDown={() => {
              if (!isButtonDisabled) setIsPointerDown(true);
            }}
            onPointerUp={() => setIsPointerDown(false)}
            onPointerLeave={() => setIsPointerDown(false)}
            onPointerCancel={() => setIsPointerDown(false)}
            onKeyDown={(event) => {
              if (!isButtonDisabled && (event.key === ' ' || event.key === 'Enter')) {
                setIsKeyDown(true);
              }
            }}
            onKeyUp={(event) => {
              if (event.key === ' ' || event.key === 'Enter') {
                setIsKeyDown(false);
              }
            }}
            onBlur={() => {
              setIsPointerDown(false);
              setIsKeyDown(false);
            }}
            disabled={isButtonDisabled}
            aria-busy={isDispensing}
            aria-label={
              isDispensing
                ? 'Dispensing capsule, please wait'
                : isCollectionTab
                  ? 'Select Fortunes, Side Quests, or Compliments to dispense'
                  : 'Press the machine button to dispense'
            }
            style={{
              left: '43.5%',
              top: '56.5%',
              width: '24%',
              height: '17%',
            }}
            className={`absolute z-30 rounded-full flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#473226] ${
              isButtonDisabled
                ? 'cursor-not-allowed'
                : 'cursor-pointer'
            }`}
          >
            {/* Fallback visual only shown if public/images/button.png is missing */}
            {buttonImgError && (
              <span
                aria-hidden="true"
                className={`w-[86%] h-[84%] rounded-full bg-[#B84759] border-2 border-[#473226] transition-transform duration-100 flex items-center justify-center ${
                  isButtonPressed && !prefersReducedMotion
                    ? 'translate-y-[8%] shadow-[0_1px_0_#473226]'
                    : 'shadow-[0_3px_0_#473226]'
                } ${isButtonDisabled ? 'opacity-70' : ''}`}
              >
                <span className="w-[45%] h-[22%] rounded-full bg-[#FAE2E7]/65 -translate-y-1" />
              </span>
            )}
          </button>

          {/* Coded Output Tray overlay positioned inside the drawn brown output tray */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-20 flex items-center justify-center overflow-visible"
            style={{
              left: '26%',
              top: '79.6%',
              width: '47%',
              height: '9.2%',
            }}
          >
            <div className="relative h-full w-full flex items-center justify-center">
              {/* Sparkles popping above the open capsule (scaled proportionally with tray) */}
              {dispensePhase === 'opening' && (
                <svg
                  viewBox="0 0 46 24"
                  fill="none"
                  className="pointer-events-none absolute -top-[90%] left-1/2 -translate-x-1/2 w-[42%] h-auto animate-sparkle-pop"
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
                  className={`h-[135%] w-auto overflow-visible ${
                    dispensePhase === 'dropping' ? 'animate-capsule-drop' : ''
                  }`}
                >
                  {/* Bottom cream capsule half */}
                  <path
                    d="M8.5 18 A9.5 9.5 0 0 0 27.5 18 Z"
                    fill="#F6EEDC"
                    stroke="#473226"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                  {/* Top tinted capsule half (tilts open on 'opening'/'unfolding') */}
                  <g className={isCapsuleOpen ? 'animate-capsule-lid-open' : ''}>
                    <path
                      d="M8.5 18 A9.5 9.5 0 0 1 27.5 18 Z"
                      fill={copy.capsuleTopBg}
                      stroke="#473226"
                      strokeWidth="1.9"
                      strokeLinejoin="round"
                    />
                    <circle cx="14.5" cy="13.5" r="1.4" fill="#FFFFFF" opacity="0.85" />
                  </g>
                </svg>
              ) : (
                <span className="w-[24%] h-[58%] rounded-full border border-dashed border-[#F6EEDC]/45" />
              )}
            </div>
          </div>
        </div>

        {/* ================= WISE FROG PNG + SPEECH BUBBLE ================= */}
        <div className="relative w-[92%] max-w-[295px] sm:max-w-none sm:w-[48.5%] sm:-ml-[14%] min-w-0 flex flex-col items-center shrink-0">
          {/* Speech Bubble above the Frog */}
          <div className="relative z-20 mb-1 sm:mb-0.5 w-full max-w-[270px] sm:max-w-none bg-[#FCF8EE] border-2 border-[#473226] rounded-2xl px-2.5 sm:px-3 py-2 shadow-[2px_3px_0px_rgba(71,50,38,0.15)]">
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

          {/* Wise Frog PNGs (exact proportions & transparency; swap images to blink, keep bounce) */}
          <div
            role="img"
            aria-label="Wise frog wizard holding a glowing staff and wearing a lilac cape"
            className="relative w-full aspect-square -mt-[6%] sm:mt-0 -mb-[14%] sm:-mb-[15%] select-none"
          >
            {/* Ambient Twinkling Sparkles scaled inside frog container */}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute top-[10%] left-[4%] w-[9%] aspect-square z-10 animate-sparkle-twinkle"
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
              className="pointer-events-none absolute top-[22%] right-[6%] w-[8%] aspect-square z-10 animate-sparkle-twinkle"
              style={{ animationDelay: '1.1s' }}
            >
              <path
                d="M9 2 L10.5 7.5 L16 9 L10.5 10.5 L9 16 L7.5 10.5 L2 9 L7.5 7.5 Z"
                fill="#F3C7D0"
                stroke="#473226"
                strokeWidth="1.1"
              />
            </svg>

            <div
              style={{ transformOrigin: '50% 77%' }}
              className={`relative w-full h-full ${
                isFrogBouncing ? 'animate-frog-bounce' : 'animate-frog-idle'
              }`}
            >
              <img
                src={FROG_IMG_SRC}
                alt=""
                aria-hidden="true"
                draggable={false}
                className={`absolute inset-0 block w-full h-full object-contain pointer-events-none select-none ${
                  showFrogBlink ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <img
                src={FROG_BLINK_IMG_SRC}
                alt=""
                aria-hidden="true"
                draggable={false}
                className={`absolute inset-0 block w-full h-full object-contain pointer-events-none select-none ${
                  showFrogBlink ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet caption below the illustration */}
      <p className="mt-0.5 sm:mt-1 text-sm text-[#705545] text-center">
        {isCollectionTab
          ? 'Viewing saved stickers \u00b7 Pick a capsule tab to draw more'
          : isDispensing
            ? 'Dispensing a fresh capsule...'
            : 'Insert a pond pebble \u00b7 Press the machine button to dispense'}
      </p>
    </div>
  );
};
