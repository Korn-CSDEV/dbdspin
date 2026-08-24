'use client';

import React, { useState } from 'react';
import { Perk, PerkCategory, PerkRarity } from '@/types/dbd';
import { PERKS } from '@/data/perks';
import { getRarityColor, getCategoryBadge, cn } from '@/lib/utils';
import { Search, X, Shield, Eye, Flame, Wrench, Skull, Sparkles, Check } from 'lucide-react';

interface PerkSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPerk: (perk: Perk) => void;
  selectedPerkIds: (string | null)[];
  currentSlotIndex: number;
}

const CATEGORIES: ('All' | PerkCategory)[] = ['All', 'Slowdown', 'Info', 'Chase', 'Utility', 'Endgame'];

export function PerkSelectorModal({
  isOpen,
  onClose,
  onSelectPerk,
  selectedPerkIds,
  currentSlotIndex,
}: PerkSelectorModalProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PerkCategory>('All');
  const [selectedRarity, setSelectedRarity] = useState<'All' | PerkRarity>('All');

  if (!isOpen) return null;

  const filteredPerks = PERKS.filter((perk) => {
    const matchesSearch =
      perk.name.toLowerCase().includes(search.toLowerCase()) ||
      perk.description.toLowerCase().includes(search.toLowerCase()) ||
      (perk.killerName && perk.killerName.toLowerCase().includes(search.toLowerCase())) ||
      perk.synergyTags.some((t) => t.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || perk.category === selectedCategory;
    const matchesRarity = selectedRarity === 'All' || perk.rarity === selectedRarity;

    return matchesSearch && matchesCategory && matchesRarity;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#14161D] border border-[#FF4655]/30 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FF4655]" /> Select Perk for Slot {currentSlotIndex + 1}
            </h3>
            <p className="text-xs text-zinc-400">Search and filter over 70+ authentic Dead by Daylight Killer perks</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/40 space-y-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search by perk name, effect, synergy tag (e.g. Scourge Hook, Hex, Anti-Heal)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700/80 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4655] transition-colors"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
                  selectedCategory === cat
                    ? 'bg-[#FF4655] text-white shadow-[0_0_10px_rgba(255,70,85,0.4)]'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Perk Grid */}
        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
          {filteredPerks.map((perk) => {
            const isAlreadyEquipped = selectedPerkIds.includes(perk.id);
            const badge = getCategoryBadge(perk.category);
            const rarity = getRarityColor(perk.rarity);

            return (
              <button
                key={perk.id}
                type="button"
                onClick={() => {
                  onSelectPerk(perk);
                  onClose();
                }}
                className={cn(
                  'p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 group cursor-pointer relative',
                  isAlreadyEquipped
                    ? 'bg-zinc-900/90 border-[#FF4655]/60 ring-1 ring-[#FF4655]/40'
                    : 'bg-zinc-900/50 hover:bg-zinc-900 border-zinc-800 hover:border-[#8A2BE2]/50 hover:shadow-lg'
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {perk.iconUrl && (
                        <div className="w-10 h-10 rotate-45 rounded-lg bg-gradient-to-br from-[#701a75] to-[#2e1065] border border-purple-400/60 flex items-center justify-center shrink-0 overflow-hidden shadow-md">
                          <img
                            src={perk.iconUrl}
                            alt={perk.name}
                            className="-rotate-45 w-8 h-8 object-contain filter brightness-110"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white group-hover:text-[#FF4655] transition-colors line-clamp-1">
                          {perk.name}
                        </h4>
                        <p className="text-[10px] text-zinc-500">{perk.killerName || 'General Perk'}</p>
                      </div>
                    </div>

                    {isAlreadyEquipped && (
                      <span className="p-1 rounded-full bg-[#FF4655]/20 text-[#FF4655] shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  {/* Category & Rarity Badges */}
                  <div className="flex items-center gap-1.5 mb-2">
                    <span
                      className={cn(
                        'text-[9px] px-2 py-0.5 rounded-full border font-bold',
                        badge.bg,
                        badge.color,
                        badge.border
                      )}
                    >
                      {perk.category}
                    </span>
                    <span className={cn('text-[9px] font-semibold', rarity.text)}>{perk.rarity}</span>
                  </div>

                  <p className="text-[11px] text-zinc-400 line-clamp-3 leading-relaxed mb-2">
                    {perk.description}
                  </p>
                </div>

                {/* Synergy Tags */}
                <div className="flex flex-wrap gap-1 pt-2 border-t border-zinc-800/60">
                  {perk.synergyTags.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] px-1.5 py-0.5 rounded bg-zinc-950 text-zinc-400 border border-zinc-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
