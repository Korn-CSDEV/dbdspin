'use client';

import React, { useState } from 'react';
import { Addon, AddonRarity } from '@/types/dbd';
import { ADDONS } from '@/data/addons';
import { getRarityColor, cn } from '@/lib/utils';
import { X, Sparkles, Check, Search } from 'lucide-react';

interface AddonSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  killerId: string | null;
  onSelectAddon: (addon: Addon) => void;
  selectedAddonIds: (string | null)[];
  currentSlotIndex: number;
}

export function AddonSelectorModal({
  isOpen,
  onClose,
  killerId,
  onSelectAddon,
  selectedAddonIds,
  currentSlotIndex,
}: AddonSelectorModalProps) {
  const [search, setSearch] = useState('');
  const [selectedRarity, setSelectedRarity] = useState<'All' | AddonRarity>('All');

  if (!isOpen || !killerId) return null;

  const killerAddons = ADDONS.filter((addon) => {
    if (addon.killerId !== killerId) return false;
    const matchesSearch =
      addon.name.toLowerCase().includes(search.toLowerCase()) ||
      addon.description.toLowerCase().includes(search.toLowerCase());
    const matchesRarity = selectedRarity === 'All' || addon.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#14161D] border border-[#FF4655]/30 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div>
            <h3 className="text-lg font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" /> Select Add-on for Slot {currentSlotIndex + 1}
            </h3>
            <p className="text-xs text-zinc-400">Equip addons specific to your chosen Killer</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-zinc-800 bg-zinc-900/40">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search add-ons by name or mechanic..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-zinc-900 border border-zinc-700/80 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4655]"
            />
          </div>
        </div>

        {/* Addon List */}
        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
          {killerAddons.map((addon) => {
            const isEquipped = selectedAddonIds.includes(addon.id);
            const rarity = getRarityColor(addon.rarity);

            return (
              <button
                key={addon.id}
                type="button"
                onClick={() => {
                  onSelectAddon(addon);
                  onClose();
                }}
                className={cn(
                  'p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 group cursor-pointer relative',
                  isEquipped
                    ? 'bg-zinc-900/90 border-amber-500/60 ring-1 ring-amber-500/40'
                    : 'bg-zinc-900/50 hover:bg-zinc-900 border-zinc-800 hover:border-amber-500/40'
                )}
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {addon.iconUrl && (
                        <div className="w-10 h-10 rounded-full bg-zinc-950 border border-amber-500/50 flex items-center justify-center shrink-0 overflow-hidden shadow-inner p-1">
                          <img
                            src={addon.iconUrl}
                            alt={addon.name}
                            className="w-full h-full object-contain filter brightness-110"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                          {addon.name}
                        </h4>
                        <span className={cn('text-[10px] font-semibold', rarity.text)}>{addon.rarity}</span>
                      </div>
                    </div>
                    {isEquipped && (
                      <span className="p-1 rounded-full bg-amber-500/20 text-amber-400 shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-3">
                    {addon.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
