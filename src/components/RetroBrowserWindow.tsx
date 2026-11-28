import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Star, Lock, Volume2, VolumeX } from 'lucide-react';

interface RetroBrowserWindowProps {
  children: React.ReactNode;
  canGoBack?: boolean;
  canGoForward?: boolean;
  onBack?: () => void;
  onForward?: () => void;
  onRefresh?: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const RetroBrowserWindow: React.FC<RetroBrowserWindowProps> = ({
  children,
  canGoBack = false,
  canGoForward = false,
  onBack,
  onForward,
  onRefresh,
  isMuted = false,
  onToggleMute,
}) => {
  const [isBookmarked, setIsBookmarked] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className={`w-full mx-auto transition-all duration-200 ${
        isExpanded ? 'max-w-[1280px]' : 'max-w-[1120px]'
      }`}
    >
      {/* Retro Browser Outer Frame */}
      <div className="bg-[#F6EEDC] border-[2.5px] border-[#473226] rounded-2xl shadow-[6px_8px_0px_rgba(71,50,38,0.22)] overflow-hidden">
        {/* Top Polka-Dot Window Title Bar */}
        <div className="polka-sage px-4 py-2.5 border-b-[2.5px] border-[#473226] flex items-center justify-between gap-4">
          {/* Left Window Title */}
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Tiny Lily-Pad Window Emblem */}
            <span
              aria-hidden="true"
              className="w-6 h-6 rounded-full bg-[#F6EEDC] border-2 border-[#473226] flex items-center justify-center shrink-0"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#6E885D]" />
            </span>
            <span className="font-display text-base sm:text-lg text-[#473226] truncate">
              https://wisefrog.pond &mdash; The Wise Frog&rsquo;s Fortune Machine
            </span>
          </div>

          {/* Right Retro Window Controls (-, [], X) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Standard window width"
              title="Standard width"
              className="w-7 h-7 rounded-md bg-[#F6EEDC] hover:bg-[#EFE9F4] border-2 border-[#473226] flex items-center justify-center text-[#473226] font-bold text-sm leading-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              &minus;
            </button>
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-label={isExpanded ? 'Restore window width' : 'Expand window width'}
              title={isExpanded ? 'Restore width' : 'Expand width'}
              className="w-7 h-7 rounded-md bg-[#F6EEDC] hover:bg-[#EFE9F4] border-2 border-[#473226] flex items-center justify-center text-[#473226] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              <span className="w-3 h-2.5 border-[1.8px] border-[#473226] rounded-[1px]" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsExpanded(false);
                onRefresh?.();
              }}
              aria-label="Reset view"
              title="Reset view"
              className="w-7 h-7 rounded-md bg-[#F3C7D0] hover:bg-[#B84759] hover:text-[#F6EEDC] border-2 border-[#473226] flex items-center justify-center text-[#473226] font-bold text-sm leading-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Navigation & Fake Address Bar Strip */}
        <div className="gingham-sage px-3 sm:px-4 py-2 border-b-2 border-[#473226] flex items-center gap-2 sm:gap-3">
          {/* Browser Nav Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onBack}
              disabled={!canGoBack}
              aria-label="Back"
              className="w-8 h-8 rounded-full bg-[#F6EEDC] hover:bg-[#EBDDC0] disabled:opacity-45 disabled:hover:bg-[#F6EEDC] border-2 border-[#473226] flex items-center justify-center text-[#473226] cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onForward}
              disabled={!canGoForward}
              aria-label="Forward"
              className="w-8 h-8 rounded-full bg-[#F6EEDC] hover:bg-[#EBDDC0] disabled:opacity-45 disabled:hover:bg-[#F6EEDC] border-2 border-[#473226] flex items-center justify-center text-[#473226] cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRefresh}
              aria-label="Refresh pond"
              className="w-8 h-8 rounded-full bg-[#F6EEDC] hover:bg-[#EBDDC0] border-2 border-[#473226] flex items-center justify-center text-[#473226] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fake Address Bar: wisefrog.pond */}
          <div className="flex-1 min-w-0 bg-[#FCF8EE] border-2 border-[#473226] rounded-full px-3.5 py-1 flex items-center justify-between gap-2 shadow-[inset_0_1px_0_rgba(71,50,38,0.08)]">
            <div className="flex items-center gap-2 min-w-0">
              <Lock className="w-3.5 h-3.5 text-[#6E885D] shrink-0" aria-hidden="true" />
              <span className="text-base text-[#473226] truncate tracking-wide">
                wisefrog.pond
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsBookmarked((prev) => !prev)}
              aria-label={isBookmarked ? 'Remove pond bookmark' : 'Bookmark pond'}
              aria-pressed={isBookmarked}
              className="p-0.5 rounded-full text-[#B84759] hover:scale-110 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#473226] shrink-0"
            >
              <Star
                className="w-4 h-4"
                fill={isBookmarked ? '#F3C7D0' : 'none'}
                stroke="#473226"
                strokeWidth={1.8}
              />
            </button>
          </div>

          {/* Sound Mute Toggle Button */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Unmute pond sounds' : 'Mute pond sounds'}
            title={isMuted ? 'Unmute sounds' : 'Mute sounds'}
            className={`h-8 px-2.5 sm:px-3 rounded-full border-2 border-[#473226] flex items-center gap-1.5 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226] ${
              isMuted
                ? 'bg-[#EBDDC0] text-[#705545] hover:bg-[#E2D0AD]'
                : 'bg-[#F6EEDC] text-[#473226] hover:bg-[#EFE9F4]'
            }`}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4 shrink-0 text-[#6E885D]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound'}</span>
          </button>
        </div>

        {/* Browser Viewport Canvas */}
        <main className="gingham-lilac px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          {children}
        </main>

        {/* Bottom Berry Polka-Dot Retro Trim */}
        <div className="polka-berry px-4 py-2 border-t-[2.5px] border-[#473226] flex items-center justify-between text-xs sm:text-sm text-[#FAE2E7]">
          <span className="tracking-wide">wisefrog.pond &middot; Storybook Edition</span>
          <span className="hidden sm:inline">Moss &amp; Parchment Press</span>
        </div>
      </div>
    </div>
  );
};
