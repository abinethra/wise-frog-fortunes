import React, { useEffect, useRef } from 'react';
import { BookmarkPlus, Check } from 'lucide-react';
import { VineCorner, VineDivider, TabMotifIcon } from './OrnamentSvgs';
import {
  VendingMachineIllustration,
  type DispensePhase,
  type JournalTab,
} from './VendingMachineIllustration';
import { CapsuleIcon } from './CapsuleIcon';
import { CollectionBoard } from './CollectionBoard';
import type { CapsuleItem, JournalCategory } from '../data/frogCapsules';
import type { SavedSticker } from '../utils/journalStorage';

export type { JournalCategory, JournalTab };

interface TabConfig {
  id: JournalTab;
  label: string;
  pageTitle: string;
  slipHeading: string;
  slipPrompt: string;
  footerPrompt: string;
  tabBg: string;
  tabInactiveBg: string;
  accentStrip: string;
  emblemBg: string;
}

const TABS: TabConfig[] = [
  {
    id: 'fortunes',
    label: 'Fortunes',
    pageTitle: 'Pond Fortunes',
    slipHeading: 'Fortune Slip',
    slipPrompt: 'Press the berry button on the machine to dispense a silly pond fortune.',
    footerPrompt: 'Lucky omen & moss-ink stamp appears here',
    tabBg: 'bg-[#C7B6D1]',
    tabInactiveBg: 'bg-[#DDD1E5] hover:bg-[#D2C3DC]',
    accentStrip: 'gingham-lilac',
    emblemBg: 'bg-[#EFE9F4]',
  },
  {
    id: 'quests',
    label: 'Side Quests',
    pageTitle: 'Side Quests',
    slipHeading: 'Quest Scroll',
    slipPrompt: 'Press the berry button for a safe, free mini quest under 10 minutes.',
    footerPrompt: 'Quest timing & cozy field note appears here',
    tabBg: 'bg-[#9AB388]',
    tabInactiveBg: 'bg-[#C6D7B7] hover:bg-[#B4CAA3]',
    accentStrip: 'gingham-sage',
    emblemBg: 'bg-[#E4ECD9]',
  },
  {
    id: 'compliments',
    label: 'Compliments',
    pageTitle: 'Kind Words',
    slipHeading: 'Keepsake Note',
    slipPrompt: 'Press the berry button to receive a gentle compliment from the wise frog.',
    footerPrompt: 'Pressed petal & keepsake seal appears here',
    tabBg: 'bg-[#F3C7D0]',
    tabInactiveBg: 'bg-[#F8DCE2] hover:bg-[#F5CFD7]',
    accentStrip: 'gingham-pink',
    emblemBg: 'bg-[#FBECEF]',
  },
  {
    id: 'collection',
    label: 'Collection',
    pageTitle: 'Sticker Collection',
    slipHeading: 'Saved Stickers',
    slipPrompt: '',
    footerPrompt: '',
    tabBg: 'bg-[#EBDDC0]',
    tabInactiveBg: 'bg-[#F2E8D4] hover:bg-[#EDE0C6]',
    accentStrip: 'gingham-sage',
    emblemBg: 'bg-[#EFE9F4]',
  },
];

interface JournalSpreadProps {
  activeTab: JournalTab;
  onSelectTab: (tab: JournalTab) => void;
  currentResult: CapsuleItem | null;
  drawNumber: number;
  dispensePhase: DispensePhase;
  lastRevealSeq: number;
  prefersReducedMotion: boolean;
  onDispense: () => void;
  savedStickers: SavedSticker[];
  storageAvailable: boolean;
  isCurrentSaved: boolean;
  onSaveToJournal: () => void;
  onDeleteSticker: (id: string) => void;
  onToggleQuestComplete: (id: string) => void;
}

export const JournalSpread: React.FC<JournalSpreadProps> = ({
  activeTab,
  onSelectTab,
  currentResult,
  drawNumber,
  dispensePhase,
  lastRevealSeq,
  prefersReducedMotion,
  onDispense,
  savedStickers,
  storageAvailable,
  isCurrentSaved,
  onSaveToJournal,
  onDeleteSticker,
  onToggleQuestComplete,
}) => {
  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const isCollectionTab = activeTab === 'collection';
  const isBusyBeforeUnfold =
    dispensePhase === 'wiggling' ||
    dispensePhase === 'dropping' ||
    dispensePhase === 'opening';

  const resultPanelRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Record<JournalTab, HTMLButtonElement | null>>({
    fortunes: null,
    quests: null,
    compliments: null,
    collection: null,
  });

  // Scroll to the result card smoothly (especially on stacked mobile) when a new result appears
  useEffect(() => {
    if (lastRevealSeq === 0 || isCollectionTab || !currentResult) return;
    const target = resultPanelRef.current;
    if (!target) return;

    const rafId = window.requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      const isNarrowViewport = window.innerWidth < 1024;
      const isPartiallyOffscreen =
        rect.top < 16 || rect.bottom > window.innerHeight - 16;

      if (isNarrowViewport || isPartiallyOffscreen) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: isNarrowViewport ? 'center' : 'nearest',
        });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [lastRevealSeq, isCollectionTab, currentResult, prefersReducedMotion]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTab = TABS[nextIndex].id;
      onSelectTab(nextTab);
      tabButtonRefs.current[nextTab]?.focus();
    }
  };

  const getPhaseTitle = () => {
    if (dispensePhase === 'wiggling') return 'Wiggling Capsules...';
    if (dispensePhase === 'dropping') return 'Dropping into Tray...';
    return 'Opening Capsule...';
  };

  return (
    <section
      aria-label="Wise Frog Open Journal"
      className="relative w-full max-w-[1160px] mx-auto pt-4 sm:pt-8 pb-2 px-0.5 sm:px-3"
    >
      {/* 4 Bookmark Tabs: 2x2 easy-tap grid on 360px phones, single row on sm+ */}
      <div
        role="tablist"
        aria-label="Journal Categories"
        className="relative z-20 grid grid-cols-2 sm:flex sm:items-end gap-1.5 sm:gap-2.5 px-1 sm:pl-8 sm:pr-3 mb-2 sm:-mb-[2px]"
      >
        {TABS.map((tab, index) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabButtonRefs.current[tab.id] = el;
              }}
              id={`tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="journal-right-panel"
              onClick={() => onSelectTab(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`group relative flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3 sm:px-5 min-h-[44px] border-2 sm:border-b-0 border-[#473226] rounded-xl sm:rounded-b-none sm:rounded-t-xl font-display text-sm sm:text-base md:text-lg tracking-wide transition-transform duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#473226] ${
                isActive
                  ? `${tab.tabBg} text-[#473226] sm:pt-2.5 sm:pb-3 sm:translate-y-0 shadow-[2px_2px_0_rgba(71,50,38,0.16)] sm:shadow-[0_-2px_0_rgba(71,50,38,0.08)] z-30`
                  : `${tab.tabInactiveBg} text-[#473226] sm:pt-2 sm:pb-2 sm:translate-y-1 opacity-95 hover:opacity-100 sm:hover:translate-y-0.5 z-10`
              }`}
            >
              <TabMotifIcon kind={tab.id} className="w-4 h-4 shrink-0" />
              <span>
                {tab.label}
                {tab.id === 'collection' && savedStickers.length > 0
                  ? ` (${savedStickers.length})`
                  : ''}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-x-2 bottom-0 h-[3px] bg-[#F6EEDC]/70 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Outer Leather Journal Cover */}
      <div className="relative z-10 bg-[#7D5B47] p-2 sm:p-4 rounded-2xl border-[2.5px] border-[#473226] shadow-[0_8px_0_rgba(71,50,38,0.22)]">
        {/* Decorative stitched cover trim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] sm:inset-[6px] rounded-[12px] border border-dashed border-[#EBDDC0]/45"
        />

        {/* Open Two-Page Parchment Spread (stacked on mobile, 2 columns on lg+) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 bg-[#F6EEDC] rounded-xl border-2 border-[#473226] overflow-hidden">
          {/* Page edge stack lines */}
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-2 left-0 w-1.5 border-r border-[#473226]/25 bg-[#EBDDC0]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute inset-y-2 right-0 w-1.5 border-l border-[#473226]/25 bg-[#EBDDC0]"
          />

          {/* ================= LEFT PAGE: VENDING MACHINE ================= */}
          <div className="relative paper-texture p-3.5 sm:p-6 lg:p-6 lg:pr-7 flex flex-col justify-between min-h-[430px] lg:min-h-[560px] border-b-2 lg:border-b-0 lg:border-r-2 border-[#473226]/75">
            {/* Spine shadow on inner right edge (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 book-gutter-left"
            />

            {/* Botanical vine corners on outer left edge */}
            <VineCorner
              position="top-left"
              className="absolute top-1.5 left-1.5 w-11 h-11 sm:w-14 sm:h-14 opacity-90"
            />
            <VineCorner
              position="bottom-left"
              className="absolute bottom-1.5 left-1.5 w-11 h-11 sm:w-14 sm:h-14 opacity-90"
            />

            {/* Left Page Header */}
            <header className="relative z-10 text-center pt-1 pb-2">
              <p className="text-xs tracking-widest uppercase text-[#5C4030]">
                Chapter I &middot; The Contraption
              </p>
              <h1 className="font-display text-xl sm:text-3xl text-[#473226] mt-0.5 text-balance">
                The Wise Frog&rsquo;s Machine
              </h1>
              <VineDivider className="mt-1.5" />
            </header>

            {/* Left Page Body: Vending Machine + Wise Frog Illustration */}
            <div className="relative z-10 flex-1 flex items-center justify-center py-1 sm:py-2">
              <VendingMachineIllustration
                activeTab={activeTab}
                dispensePhase={dispensePhase}
                hasDispensedOnce={drawNumber > 0}
                savedCount={savedStickers.length}
                prefersReducedMotion={prefersReducedMotion}
                onDispense={onDispense}
              />
            </div>

            {/* Page Number */}
            <footer className="relative z-10 pt-2 sm:pt-3 text-center text-xs text-[#5C4030]">
              <span>Page 01</span>
            </footer>
          </div>

          {/* Center Book Spine Binding Stitch Marks (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col justify-evenly items-center pointer-events-none absolute inset-y-8 left-1/2 -translate-x-1/2 w-5 z-20"
          >
            {[0, 1, 2, 3, 4].map((stitch) => (
              <span
                key={stitch}
                className="w-4 h-[3px] rounded-full bg-[#473226]/55 border border-[#F6EEDC]/60"
              />
            ))}
          </div>

          {/* ================= RIGHT PAGE: RESULTS OR COLLECTION ================= */}
          <div
            id="journal-right-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            ref={resultPanelRef}
            className="relative paper-texture p-4 sm:p-8 lg:pl-10 flex flex-col justify-between min-h-[430px] lg:min-h-[540px] scroll-mt-4"
          >
            {/* Spine shadow on inner left edge (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 book-gutter-right"
            />

            {/* Botanical vine corners on outer right edge */}
            <VineCorner
              position="top-right"
              className="absolute top-1.5 right-1.5 w-11 h-11 sm:w-14 sm:h-14 opacity-90"
            />
            <VineCorner
              position="bottom-right"
              className="absolute bottom-1.5 right-1.5 w-11 h-11 sm:w-14 sm:h-14 opacity-90"
            />

            {/* Right Page Header */}
            <header className="relative z-10 text-center pt-1 pb-2">
              <p className="text-xs tracking-widest uppercase text-[#5C4030]">
                {isCollectionTab
                  ? 'Scrapbook \u00b7 Saved Stickers'
                  : `Chapter II \u00b7 ${currentTab.label}`}
              </p>
              <h2 className="font-display text-xl sm:text-3xl text-[#473226] mt-0.5 text-balance">
                {currentTab.pageTitle}
              </h2>
              <VineDivider className="mt-1.5" />
            </header>

            {/* Right Page Body */}
            {isCollectionTab ? (
              <div className="relative z-10 flex-1 flex flex-col">
                <CollectionBoard
                  stickers={savedStickers}
                  storageAvailable={storageAvailable}
                  onDeleteSticker={onDeleteSticker}
                  onToggleQuestComplete={onToggleQuestComplete}
                />
              </div>
            ) : (
              <div
                className="relative z-10 flex-1 flex flex-col justify-center gap-4 py-2"
                aria-live="polite"
              >
                {/* Primary Result Slip Frame */}
                <div className="relative bg-[#FCF8EE] hand-drawn-card p-4 sm:p-6 min-h-[250px] sm:min-h-[265px] flex flex-col justify-between">
                  {/* Tiny inner vine corners on result slip */}
                  <VineCorner
                    position="top-left"
                    className="absolute top-1 left-1 w-8 h-8 sm:w-9 sm:h-9 opacity-75"
                  />
                  <VineCorner
                    position="top-right"
                    className="absolute top-1 right-1 w-8 h-8 sm:w-9 sm:h-9 opacity-75"
                  />
                  <VineCorner
                    position="bottom-left"
                    className="absolute bottom-1 left-1 w-8 h-8 sm:w-9 sm:h-9 opacity-75"
                  />
                  <VineCorner
                    position="bottom-right"
                    className="absolute bottom-1 right-1 w-8 h-8 sm:w-9 sm:h-9 opacity-75"
                  />

                  {/* Gingham Ribbon Header Inside Slip */}
                  <div
                    className={`mx-auto px-4 py-1 border border-[#473226] rounded-md ${currentTab.accentStrip}`}
                  >
                    <span className="font-display text-base text-[#473226]">
                      {currentTab.slipHeading}
                    </span>
                  </div>

                  {/* Result Content Area */}
                  {isBusyBeforeUnfold ? (
                    <div className="my-auto py-6 px-3 text-center transition-opacity duration-150">
                      <div
                        className={`w-14 h-14 mx-auto mb-3 rounded-full ${currentTab.emblemBg} border-2 border-[#473226] flex items-center justify-center`}
                      >
                        <TabMotifIcon kind={activeTab} className="w-7 h-7" />
                      </div>
                      <p className="font-display text-xl text-[#473226] text-balance">
                        {getPhaseTitle()}
                      </p>
                      <p className="mt-1.5 text-base text-[#5C4030] max-w-[32ch] mx-auto leading-relaxed">
                        Preparing a fresh {currentTab.slipHeading.toLowerCase()} for your journal.
                      </p>
                    </div>
                  ) : currentResult ? (
                    <div
                      key={`${currentResult.id}-${drawNumber}`}
                      className="my-auto py-4 px-1.5 sm:px-3 text-center animate-note-unfold"
                    >
                      <div className="relative w-14 h-14 mx-auto mb-3">
                        {/* Soft twinkling sparkles beside result emblem */}
                        <svg
                          viewBox="0 0 18 18"
                          fill="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-1.5 -left-5 w-4 h-4 animate-sparkle-twinkle"
                        >
                          <path
                            d="M9 1 L10.7 7.3 L17 9 L10.7 10.7 L9 17 L7.3 10.7 L1 9 L7.3 7.3 Z"
                            fill="#F3C7D0"
                            stroke="#473226"
                            strokeWidth="1.2"
                          />
                        </svg>
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-1 -right-5 w-3.5 h-3.5 animate-sparkle-twinkle"
                          style={{ animationDelay: '0.9s' }}
                        >
                          <path
                            d="M8 1 L9.5 6.5 L15 8 L9.5 9.5 L8 15 L6.5 9.5 L1 8 L6.5 6.5 Z"
                            fill="#C6D7B7"
                            stroke="#473226"
                            strokeWidth="1.2"
                          />
                        </svg>

                        <div
                          className={`w-14 h-14 rounded-full ${currentTab.emblemBg} border-2 border-[#473226] shadow-[2px_2px_0px_rgba(71,50,38,0.14)] flex items-center justify-center`}
                        >
                          <CapsuleIcon name={currentResult.icon} className="w-7 h-7 text-[#473226]" />
                        </div>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl text-[#473226] text-balance">
                        {currentResult.title}
                      </h3>
                      <p className="mt-2 text-base sm:text-[19px] text-[#473226] max-w-[34ch] mx-auto leading-snug">
                        {currentResult.text}
                      </p>

                      {/* Save to journal button */}
                      <div className="mt-4 flex justify-center">
                        <button
                          type="button"
                          onClick={onSaveToJournal}
                          disabled={isCurrentSaved}
                          aria-label={
                            isCurrentSaved
                              ? `${currentResult.title} is saved to your journal collection`
                              : `Save ${currentResult.title} to your journal collection`
                          }
                          className={`inline-flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-lg border-2 border-[#473226] font-display text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#473226] ${
                            isCurrentSaved
                              ? 'bg-[#E4ECD9] text-[#473226] cursor-default opacity-90'
                              : 'bg-[#9AB388] hover:bg-[#89A576] text-[#473226] shadow-[2px_2px_0px_#473226] active:translate-y-0.5 active:shadow-none cursor-pointer'
                          }`}
                        >
                          {isCurrentSaved ? (
                            <>
                              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Saved to journal</span>
                            </>
                          ) : (
                            <>
                              <BookmarkPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
                              <span>Save to journal</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="my-auto py-6 px-3 text-center">
                      <div
                        className={`w-12 h-12 mx-auto mb-3 rounded-full ${currentTab.emblemBg} border-2 border-[#473226] flex items-center justify-center`}
                      >
                        <TabMotifIcon kind={activeTab} className="w-6 h-6" />
                      </div>
                      <p className="font-display text-xl text-[#473226] text-balance">
                        Awaiting a Capsule
                      </p>
                      <p className="mt-1.5 text-base text-[#5C4030] max-w-[32ch] mx-auto leading-relaxed">
                        {currentTab.slipPrompt}
                      </p>
                    </div>
                  )}

                  {/* Bottom Dotted Tear Line */}
                  <div className="pt-2 border-t border-dashed border-[#473226]/35 flex items-center justify-between text-xs text-[#5C4030]">
                    <span>wisefrog.pond</span>
                    <span className="tabular-nums">
                      {currentResult
                        ? `No. ${String(drawNumber).padStart(2, '0')}`
                        : 'No. —'}
                    </span>
                  </div>
                </div>

                {/* Ruled Margin Notes / Keepsake Slot */}
                <div className="relative bg-[#F3E9D2]/70 border border-[#473226]/60 rounded-lg px-4 py-3 journal-lines min-h-[82px] flex flex-col justify-between">
                  <div className="flex items-center justify-between text-sm text-[#473226]">
                    <span className="font-display">Pond Margin Notes</span>
                    <span className="text-xs text-[#5C4030]">
                      {currentResult ? currentTab.label : 'Ready'}
                    </span>
                  </div>
                  <p className="text-sm text-[#473226] italic">
                    {currentResult ? currentResult.note : currentTab.footerPrompt}
                  </p>
                </div>
              </div>
            )}

            {/* Page Number */}
            <footer className="relative z-10 pt-2 sm:pt-3 text-center text-xs text-[#5C4030]">
              <span>Page 02</span>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
};
