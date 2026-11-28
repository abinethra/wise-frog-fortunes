/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { RetroBrowserWindow } from './components/RetroBrowserWindow';
import { JournalSpread, type JournalCategory } from './components/JournalSpread';
import type { DispensePhase } from './components/VendingMachineIllustration';
import { pickRandomCapsule, type CapsuleItem } from './data/frogCapsules';
import {
  playCapsuleDrop,
  playCapsuleOpenChime,
  playCapsuleRattle,
  playPaperUnfold,
  playSoftClick,
} from './utils/pondAudio';

export default function App() {
  const [history, setHistory] = useState<JournalCategory[]>(['fortunes']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const [dispensePhase, setDispensePhase] = useState<DispensePhase>('idle');
  const [resultsByCategory, setResultsByCategory] = useState<
    Partial<Record<JournalCategory, CapsuleItem>>
  >({});
  const [drawCountByCategory, setDrawCountByCategory] = useState<
    Partial<Record<JournalCategory, number>>
  >({});

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const timerIdsRef = useRef<number[]>([]);
  const activeTab = history[historyIndex];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const clearPendingTimers = () => {
    for (const id of timerIdsRef.current) {
      window.clearTimeout(id);
    }
    timerIdsRef.current = [];
    setDispensePhase('idle');
  };

  useEffect(() => {
    return () => {
      for (const id of timerIdsRef.current) {
        window.clearTimeout(id);
      }
    };
  }, []);

  const scheduleStep = (fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    timerIdsRef.current.push(id);
  };

  const handleSelectTab = (tab: JournalCategory) => {
    if (tab === activeTab) return;
    playSoftClick(isMuted);
    clearPendingTimers();
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(tab);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      playSoftClick(isMuted);
      clearPendingTimers();
      setHistoryIndex((idx) => idx - 1);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      playSoftClick(isMuted);
      clearPendingTimers();
      setHistoryIndex((idx) => idx + 1);
    }
  };

  const handleRefresh = () => {
    playSoftClick(isMuted);
    clearPendingTimers();
    setHistory(['fortunes']);
    setHistoryIndex(0);
    setResultsByCategory({});
    setDrawCountByCategory({});
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (!next) {
        playSoftClick(false);
      }
      return next;
    });
  };

  const handleDispense = () => {
    if (dispensePhase !== 'idle') return;

    const targetCategory = activeTab;
    const previousItemId = resultsByCategory[targetCategory]?.id ?? null;

    clearPendingTimers();
    playSoftClick(isMuted);

    if (prefersReducedMotion) {
      setDispensePhase('opening');
      scheduleStep(() => {
        const nextItem = pickRandomCapsule(targetCategory, previousItemId);
        setResultsByCategory((prev) => ({
          ...prev,
          [targetCategory]: nextItem,
        }));
        setDrawCountByCategory((prev) => ({
          ...prev,
          [targetCategory]: (prev[targetCategory] ?? 0) + 1,
        }));
        playCapsuleOpenChime(isMuted);
        setDispensePhase('idle');
      }, 150);
      return;
    }

    // Step 1: Capsules wiggle & frog bounces
    setDispensePhase('wiggling');
    playCapsuleRattle(isMuted);

    // Step 2: Capsule drops into output tray
    scheduleStep(() => {
      setDispensePhase('dropping');
      playCapsuleDrop(isMuted);
    }, 450);

    // Step 3: Capsule pops open with sparkles
    scheduleStep(() => {
      setDispensePhase('opening');
      playCapsuleOpenChime(isMuted);
    }, 840);

    // Step 4: Paper note unfolds on the right page
    scheduleStep(() => {
      const nextItem = pickRandomCapsule(targetCategory, previousItemId);
      setResultsByCategory((prev) => ({
        ...prev,
        [targetCategory]: nextItem,
      }));
      setDrawCountByCategory((prev) => ({
        ...prev,
        [targetCategory]: (prev[targetCategory] ?? 0) + 1,
      }));
      setDispensePhase('unfolding');
      playPaperUnfold(isMuted);
    }, 1260);

    // Step 5: Settle back to idle & re-enable button
    scheduleStep(() => {
      setDispensePhase('idle');
      timerIdsRef.current = [];
    }, 1640);
  };

  return (
    <div className="min-h-screen pond-tabletop py-6 sm:py-10 px-3 sm:px-6 flex items-center justify-center">
      <RetroBrowserWindow
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        onBack={handleBack}
        onForward={handleForward}
        onRefresh={handleRefresh}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      >
        <JournalSpread
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          currentResult={resultsByCategory[activeTab] ?? null}
          drawNumber={drawCountByCategory[activeTab] ?? 0}
          dispensePhase={dispensePhase}
          onDispense={handleDispense}
        />
      </RetroBrowserWindow>
    </div>
  );
}
