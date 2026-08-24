'use client';

import React, { useState } from 'react';
import { useRouletteStore } from '@/stores/useRouletteStore';
import { generateRandomSeed } from '@/lib/prng';
import { KeyRound, RefreshCw, Copy, Check } from 'lucide-react';

export function SeedControl() {
  const { currentSeed, setSeed, spin } = useRouletteStore();
  const [inputSeed, setInputSeed] = useState(currentSeed);
  const [copied, setCopied] = useState(false);

  const handleApplySeed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputSeed.trim()) return;
    setSeed(inputSeed.trim());
    spin(inputSeed.trim());
  };

  const handleGenerateNewSeed = () => {
    const newSeed = generateRandomSeed();
    setInputSeed(newSeed);
    setSeed(newSeed);
    spin(newSeed);
  };

  const handleCopyShareLink = () => {
    const url = `${window.location.origin}/roulette?seed=${currentSeed}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="p-4 rounded-2xl bg-[#14161D] border border-zinc-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Seed Input Form */}
        <form onSubmit={handleApplySeed} className="flex items-center gap-2 flex-1">
          <div className="relative flex-1">
            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              value={inputSeed}
              onChange={(e) => setInputSeed(e.target.value)}
              placeholder="e.g. SEED-9A82FZ"
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700 text-xs font-mono font-bold text-white uppercase focus:outline-none focus:border-[#FF4655]"
            />
          </div>

          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-200 transition-colors uppercase"
          >
            Apply
          </button>

          <button
            type="button"
            onClick={handleGenerateNewSeed}
            className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
            title="Generate Random Seed"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </form>

        {/* Share Action */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share Seed'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
