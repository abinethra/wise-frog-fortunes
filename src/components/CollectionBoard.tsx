import React, { useState } from 'react';
import { Trash2, Check } from 'lucide-react';
import type { JournalCategory } from '../data/frogCapsules';
import type { SavedSticker } from '../utils/journalStorage';
import { CapsuleIcon } from './CapsuleIcon';
import { TabMotifIcon } from './OrnamentSvgs';

type CollectionFilter = 'all' | JournalCategory;

interface CollectionBoardProps {
  stickers: SavedSticker[];
  storageAvailable: boolean;
  onDeleteSticker: (id: string) => void;
  onToggleQuestComplete: (id: string) => void;
}

const CATEGORY_META: Record<
  JournalCategory,
  {
    label: string;
    tapeClass: string;
    sealBg: string;
    tiltClass: string;
  }
> = {
  fortunes: {
    label: 'Fortune',
    tapeClass: 'bg-[#C7B6D1]/85 -rotate-2',
    sealBg: 'bg-[#EFE9F4]',
    tiltClass: 'hover:-rotate-1',
  },
  quests: {
    label: 'Side Quest',
    tapeClass: 'bg-[#9AB388]/85 rotate-2',
    sealBg: 'bg-[#E4ECD9]',
    tiltClass: 'hover:rotate-1',
  },
  compliments: {
    label: 'Compliment',
    tapeClass: 'bg-[#F3C7D0]/90 -rotate-1',
    sealBg: 'bg-[#FBECEF]',
    tiltClass: 'hover:-rotate-1',
  },
};

const FILTER_OPTIONS: { id: CollectionFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fortunes', label: 'Fortunes' },
  { id: 'quests', label: 'Side Quests' },
  { id: 'compliments', label: 'Compliments' },
];

export const CollectionBoard: React.FC<CollectionBoardProps> = ({
  stickers,
  storageAvailable,
  onDeleteSticker,
  onToggleQuestComplete,
}) => {
  const [filter, setFilter] = useState<CollectionFilter>('all');

  const filteredStickers =
    filter === 'all' ? stickers : stickers.filter((s) => s.category === filter);

  const completedQuestsCount = stickers.filter(
    (s) => s.category === 'quests' && s.completed,
  ).length;

  return (
    <div className="flex-1 flex flex-col gap-3 py-1">
      {/* Summary & Category Filter Controls */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#705545]">
          <span className="tabular-nums">
            {stickers.length} {stickers.length === 1 ? 'sticker' : 'stickers'} saved
            {completedQuestsCount > 0 && (
              <>
                {' '}
                &middot; {completedQuestsCount}{' '}
                {completedQuestsCount === 1 ? 'quest' : 'quests'} stamped
              </>
            )}
          </span>
          {!storageAvailable && (
            <span>Session-only mode (storage unavailable)</span>
          )}
        </div>

        {/* Filter buttons */}
        <div
          role="group"
          aria-label="Filter saved stickers"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilter(opt.id)}
                aria-pressed={isActive}
                className={`px-3 py-1 min-h-[32px] rounded-md border border-[#473226] text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226] ${
                  isActive
                    ? 'bg-[#C7B6D1] text-[#473226] font-semibold'
                    : 'bg-[#FCF8EE] text-[#5C4030] hover:bg-[#EFE9F4]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State or Sticker Grid */}
      {filteredStickers.length === 0 ? (
        <div className="my-auto bg-[#FCF8EE] hand-drawn-card p-6 text-center min-h-[260px] flex flex-col items-center justify-center">
          <div className="w-12 h-12 mb-3 rounded-full bg-[#EFE9F4] border-2 border-[#473226] flex items-center justify-center">
            <TabMotifIcon kind="collection" className="w-6 h-6" />
          </div>
          <p className="font-display text-xl text-[#473226] text-balance">
            {stickers.length === 0 ? 'Your Sticker Page Is Bare' : 'No Stickers Here Yet'}
          </p>
          <p className="mt-1.5 text-base text-[#705545] max-w-[30ch] leading-relaxed">
            {stickers.length === 0
              ? 'Dispense a fortune, side quest, or compliment and press "Save to journal" to stick it here.'
              : 'Try picking a different category filter or save a new capsule from this tab.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[370px] overflow-y-auto pr-1 pt-3 pb-2">
          {filteredStickers.map((sticker) => {
            const meta = CATEGORY_META[sticker.category];
            return (
              <article
                key={sticker.id}
                className={`relative bg-[#FCF8EE] border-2 border-[#473226] rounded-[14px_11px_13px_12px] p-3.5 pt-4 shadow-[3px_3px_0px_rgba(71,50,38,0.16)] transition-transform duration-150 flex flex-col justify-between gap-2.5 ${meta.tiltClass}`}
              >
                {/* Decorative Washi Tape Strip at Top Center */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-3.5 border border-[#473226]/70 rounded-[2px] ${meta.tapeClass}`}
                />

                {/* Top Metadata + Delete Button */}
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs text-[#705545] tracking-wide">
                    {meta.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteSticker(sticker.id)}
                    aria-label={`Delete ${sticker.title} sticker`}
                    title="Delete sticker"
                    className="w-7 h-7 -mt-1 -mr-1 rounded-full bg-[#F6EEDC] hover:bg-[#F3C7D0] border border-[#473226]/70 flex items-center justify-center text-[#5C4030] hover:text-[#8F3140] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#473226]"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Sticker Icon + Title + Text */}
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-full ${meta.sealBg} border-[1.8px] border-[#473226] flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    <CapsuleIcon name={sticker.icon} className="w-4.5 h-4.5 text-[#473226]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base leading-tight text-[#473226]">
                      {sticker.title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-[#5C4030]">
                      {sticker.text}
                    </p>
                  </div>
                </div>

                {/* Side Quest Checkbox & Ink Stamp */}
                {sticker.category === 'quests' && (
                  <div className="pt-2 border-t border-dashed border-[#473226]/30 flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 text-sm text-[#473226] cursor-pointer select-none min-h-[28px]">
                      <span className="relative flex items-center justify-center w-4.5 h-4.5">
                        <input
                          type="checkbox"
                          checked={sticker.completed}
                          onChange={() => onToggleQuestComplete(sticker.id)}
                          className="peer appearance-none w-4.5 h-4.5 rounded-[4px] border-[1.8px] border-[#473226] bg-[#F6EEDC] checked:bg-[#9AB388] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#473226]"
                        />
                        <Check
                          className="pointer-events-none absolute w-3 h-3 text-[#473226] opacity-0 peer-checked:opacity-100"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                      </span>
                      <span>Quest complete</span>
                    </label>

                    {sticker.completed && (
                      <div
                        aria-label="Quest complete stamp"
                        className="px-2 py-0.5 border-2 border-[#B84759] rounded-md bg-[#FAE2E7]/80 text-[#B84759] font-display text-[11px] leading-tight tracking-wider uppercase -rotate-6 select-none shrink-0 shadow-[1px_1px_0_rgba(184,71,89,0.2)]"
                      >
                        &#9733; Stamped
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
