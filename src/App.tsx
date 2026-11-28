/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { RetroBrowserWindow } from './components/RetroBrowserWindow';
import { JournalSpread, type JournalCategory } from './components/JournalSpread';
import { pickRandomCapsule, type CapsuleItem } from './data/frogCapsules';

const DISPENSE_DURATION_MS = 550;

export default function App() {
  const [history, setHistory] = useState<JournalCategory[]>(['fortunes']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [isDispensing, setIsDispensing] = useState(false);
  const [resultsByCategory, setResultsByCategory] = useState<
    Partial<Record<JournalCategory, CapsuleItem>>
  >({});
  const [drawCountByCategory, setDrawCountByCategory] = useState<
    Partial<Record<JournalCategory, number>>
  >({});

  const dispenseTimerRef = useRef<number | null>(null);
  const activeTab = history[historyIndex];

  const clearPendingDispense = () => {
    if (dispenseTimerRef.current !== null) {
      window.clearTimeout(dispenseTimerRef.current);
      dispenseTimerRef.current = null;
    }
    setIsDispensing(false);
  };

  useEffect(() => {
    return () => {
      if (dispenseTimerRef.current !== null) {
        window.clearTimeout(dispenseTimerRef.current);
      }
    };
  }, []);

  const handleSelectTab = (tab: JournalCategory) => {
    if (tab === activeTab) return;
    clearPendingDispense();
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(tab);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      clearPendingDispense();
      setHistoryIndex((idx) => idx - 1);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      clearPendingDispense();
      setHistoryIndex((idx) => idx + 1);
    }
  };

  const handleRefresh = () => {
    clearPendingDispense();
    setHistory(['fortunes']);
    setHistoryIndex(0);
    setResultsByCategory({});
    setDrawCountByCategory({});
  };

  const handleDispense = () => {
    if (isDispensing) return;

    const targetCategory = activeTab;
    const previousItemId = resultsByCategory[targetCategory]?.id ?? null;

    setIsDispensing(true);
    dispenseTimerRef.current = window.setTimeout(() => {
      const nextItem = pickRandomCapsule(targetCategory, previousItemId);
      setResultsByCategory((prev) => ({
        ...prev,
        [targetCategory]: nextItem,
      }));
      setDrawCountByCategory((prev) => ({
        ...prev,
        [targetCategory]: (prev[targetCategory] ?? 0) + 1,
      }));
      setIsDispensing(false);
      dispenseTimerRef.current = null;
    }, DISPENSE_DURATION_MS);
  };

  return (
    <div className="min-h-screen pond-tabletop py-6 sm:py-10 px-3 sm:px-6 flex items-center justify-center">
      <RetroBrowserWindow
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        onBack={handleBack}
        onForward={handleForward}
        onRefresh={handleRefresh}
      >
        <JournalSpread
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          currentResult={resultsByCategory[activeTab] ?? null}
          drawNumber={drawCountByCategory[activeTab] ?? 0}
          isDispensing={isDispensing}
          onDispense={handleDispense}
        />
      </RetroBrowserWindow>
    </div>
  );
}
