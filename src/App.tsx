/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { RetroBrowserWindow } from './components/RetroBrowserWindow';
import { JournalSpread, type JournalCategory } from './components/JournalSpread';

export default function App() {
  const [history, setHistory] = useState<JournalCategory[]>(['fortunes']);
  const [historyIndex, setHistoryIndex] = useState(0);

  const activeTab = history[historyIndex];

  const handleSelectTab = (tab: JournalCategory) => {
    if (tab === activeTab) return;
    const nextHistory = history.slice(0, historyIndex + 1);
    nextHistory.push(tab);
    setHistory(nextHistory);
    setHistoryIndex(nextHistory.length - 1);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex((idx) => idx - 1);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((idx) => idx + 1);
    }
  };

  const handleRefresh = () => {
    setHistory(['fortunes']);
    setHistoryIndex(0);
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
        <JournalSpread activeTab={activeTab} onSelectTab={handleSelectTab} />
      </RetroBrowserWindow>
    </div>
  );
}
