'use client';

import React from 'react';
import { Addon } from '@/types/dbd';
import { getRarityColor, cn } from '@/lib/utils';
import { Plus, X, Lock, Unlock, Sparkles } from 'lucide-react';
import { useLanguageStore } from '@/stores/useLanguageStore';

interface AddonSlotProps {
  addon: Addon | null;
  slotIndex: number;
  isLocked?: boolean;
  onToggleLock?: () => void;
  onClick?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
}

export function AddonSlot({
  addon,
  slotIndex,
  isLocked = false,
  onToggleLock,
  onClick,
  onRemove,
  disabled = false,
}: AddonSlotProps) {
  const { lang } = useLanguageStore();
  const rarityInfo = addon ? getRarityColor(addon.rarity) : null;

  return (
    <div className="flex flex-col items-center group relative">
      <div className="relative flex items-center justify-center w-16 h-16">
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          className={cn(
            'w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 relative cursor-pointer',
            addon
              ? `${rarityInfo?.bg} border-2 ${rarityInfo?.border} shadow-md hover:scale-105`
              : 'bg-[#14161D]/80 border-2 border-dashed border-zinc-700/60 hover:border-[#FF4655]/60 hover:bg-[#1E222D]'
          )}
          style={{
            boxShadow: addon ? `0 0 12px ${rarityInfo?.glow}` : 'none',
          }}
        >
          {addon ? (
            <div className="flex flex-col items-center justify-center w-full h-full p-1 text-center select-none">
              {addon.iconUrl ? (
                <img
                  src={addon.iconUrl}
                  alt={addon.name}
                  className="w-full h-full object-contain p-0.5"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <>
                  <Sparkles className={cn('w-4 h-4 mb-0.5', rarityInfo?.text)} />
                  <span className="text-[9px] font-bold text-white/90 line-clamp-1 max-w-[44px]">
                    {addon.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 3)}
                  </span>
                </>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center text-zinc-500 group-hover:text-[#FF4655] transition-colors">
              <Plus className="w-4 h-4 opacity-70" />
              <span className="text-[8px] font-medium">Add-on {slotIndex + 1}</span>
            </div>
          )}
        </button>

        {/* Lock Toggle */}
        {onToggleLock && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleLock();
            }}
            className={cn(
              'absolute -top-1 -right-1 z-20 p-1 rounded-full border transition-all shadow-md cursor-pointer',
              isLocked
                ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                : 'bg-zinc-900/90 border-zinc-700 text-zinc-400 hover:text-white'
            )}
            title={isLocked ? 'Slot Locked' : 'Lock Slot'}
          >
            {isLocked ? <Lock className="w-2.5 h-2.5" /> : <Unlock className="w-2.5 h-2.5" />}
          </button>
        )}

        {/* Remove Button */}
        {addon && onRemove && !onToggleLock && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute -top-1 -right-1 z-20 p-1 rounded-full bg-red-950/80 border border-red-500/50 text-red-400 hover:bg-red-600 hover:text-white transition-all shadow-md opacity-0 group-hover:opacity-100 cursor-pointer"
            title="Remove Add-on"
          >
            <X className="w-2.5 h-2.5" />
          </button>
        )}

        {/* Rich Hover Card Popover Tooltip for Add-on */}
        {addon && (
          <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-64 sm:w-72 p-3.5 rounded-xl bg-zinc-950/95 backdrop-blur-xl border border-amber-500/40 shadow-[0_10px_35px_rgba(0,0,0,0.9)] transition-all duration-200 z-50 pointer-events-none text-left">
            <div className="flex items-start gap-2.5 mb-2">
              {addon.iconUrl && (
                <div className="w-10 h-10 rounded-full bg-zinc-900 border border-amber-500/50 flex items-center justify-center shrink-0 overflow-hidden shadow-inner p-1">
                  <img
                    src={addon.iconUrl}
                    alt={addon.name}
                    className="w-full h-full object-contain filter brightness-110"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-black text-xs text-white tracking-wide">{addon.name}</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] text-zinc-400">Add-on</span>
                  <span className={cn('text-[10px] px-1.5 py-0.2 rounded font-bold uppercase', rarityInfo?.text)}>
                    • {addon.rarity}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-2 font-normal">
              {addon.description}
            </p>

            {/* Tooltip Arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-950/95" />
          </div>
        )}
      </div>

      {/* Addon Details */}
      {addon && (
        <div className="mt-1 text-center max-w-[100px]">
          <p className="text-[11px] font-semibold text-zinc-200 line-clamp-1 truncate" title={addon.name}>
            {addon.name}
          </p>
          <span className={cn('text-[9px] font-medium', rarityInfo?.text)}>
            {addon.rarity}
          </span>
        </div>
      )}
    </div>
  );
}
