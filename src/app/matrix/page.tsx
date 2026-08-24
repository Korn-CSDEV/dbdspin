'use client';

import React, { useState, useMemo } from 'react';
import { Killer, KillerTier, KillerDifficulty, PlaystyleTag } from '@/types/dbd';
import { KILLERS } from '@/data/killers';
import { KillerCard } from '@/components/matrix/KillerCard';
import { KillerModal } from '@/components/matrix/KillerModal';
import { TierSwimlanes } from '@/components/matrix/TierSwimlanes';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import {
  Search,
  Grid,
  Layers,
  Filter,
  SlidersHorizontal,
  Flame,
  Zap,
  Activity,
  ArrowUpDown,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TIERS: ('All' | KillerTier)[] = ['All', 'S', 'A', 'B', 'C', 'D'];
const DIFFICULTIES: ('All' | KillerDifficulty)[] = ['All', 'Easy', 'Intermediate', 'Hard', 'Master'];
const PLAYSTYLES: ('All' | PlaystyleTag)[] = [
  'All',
  'Chase',
  'Map Pressure',
  'Stealth',
  'Setup/Trap',
  'Ranged',
  'Mobility',
  'Hit & Run',
];

type SortOption = 'tier-desc' | 'difficulty' | 'speed-desc' | 'tr-asc' | 'name-asc';

export default function MatrixPage() {
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const [search, setSearch] = useState('');
  const [selectedTier, setSelectedTier] = useState<'All' | KillerTier>('All');
  const [selectedDiff, setSelectedDiff] = useState<'All' | KillerDifficulty>('All');
  const [selectedPlaystyle, setSelectedPlaystyle] = useState<'All' | PlaystyleTag>('All');
  const [sortBy, setSortBy] = useState<SortOption>('tier-desc');
  const [viewMode, setViewMode] = useState<'grid' | 'swimlanes'>('grid');

  const [selectedKiller, setSelectedKiller] = useState<Killer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSelectKiller = (killer: Killer) => {
    setSelectedKiller(killer);
    setModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearch('');
    setSelectedTier('All');
    setSelectedDiff('All');
    setSelectedPlaystyle('All');
    setSortBy('tier-desc');
  };

  const filteredKillers = useMemo(() => {
    return KILLERS.filter((killer) => {
      // Search text
      if (search.trim()) {
        const q = search.toLowerCase();
        const matchesName = killer.name.toLowerCase().includes(q);
        const matchesAlias = killer.alias.toLowerCase().includes(q);
        const matchesPower = killer.powerName.toLowerCase().includes(q);
        if (!matchesName && !matchesAlias && !matchesPower) {
          return false;
        }
      }

      // Tier filter
      if (selectedTier !== 'All' && killer.tier !== selectedTier) {
        return false;
      }

      // Difficulty filter
      if (selectedDiff !== 'All' && killer.difficulty !== selectedDiff) {
        return false;
      }

      // Playstyle filter
      if (selectedPlaystyle !== 'All' && !killer.playstyleTags.includes(selectedPlaystyle)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'tier-desc': {
          const tierRank: Record<KillerTier, number> = { S: 5, A: 4, B: 3, C: 2, D: 1 };
          return tierRank[b.tier] - tierRank[a.tier];
        }
        case 'difficulty': {
          const diffRank: Record<KillerDifficulty, number> = { Easy: 1, Intermediate: 2, Hard: 3, Master: 4 };
          return diffRank[a.difficulty] - diffRank[b.difficulty];
        }
        case 'speed-desc':
          return b.movementSpeed - a.movementSpeed;
        case 'tr-asc':
          return a.terrorRadius - b.terrorRadius;
        case 'name-asc':
          return a.alias.localeCompare(b.alias);
        default:
          return a.alias.localeCompare(b.alias);
      }
    });
  }, [search, selectedTier, selectedDiff, selectedPlaystyle, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF4655]/10 border border-[#FF4655]/30 text-[#FF4655] text-xs font-mono font-bold tracking-widest uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> {t.matrix.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white uppercase font-mono tracking-tight">
            {t.matrix.title}
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl mt-1">
            {t.matrix.subtitle}
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer',
              viewMode === 'grid'
                ? 'bg-[#FF4655] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            )}
          >
            <Grid className="w-3.5 h-3.5" /> {lang === 'th' ? 'มุมมองการ์ด (Grid)' : 'Grid View'}
          </button>

          <button
            type="button"
            onClick={() => setViewMode('swimlanes')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer',
              viewMode === 'swimlanes'
                ? 'bg-[#8A2BE2] text-white shadow-md'
                : 'text-zinc-400 hover:text-white'
            )}
          >
            <Layers className="w-3.5 h-3.5" /> {lang === 'th' ? 'แยกตามเทียร์ (Swimlanes)' : 'Tier Swimlanes'}
          </button>
        </div>
      </div>

      {/* Multi-Dimensional Filter & Search Bar */}
      <div className="rounded-2xl bg-[#14161D] border border-zinc-800 p-5 space-y-4 shadow-xl">
        {/* Search Bar + Sort Dropdown */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder={t.common.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700/80 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4655] transition-colors"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort killers by"
                className="w-full sm:w-48 pl-3 pr-8 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700/80 text-xs font-semibold text-zinc-200 focus:outline-none focus:border-[#FF4655] cursor-pointer"
              >
                <option value="tier-desc">Sort: Tier (S to D)</option>
                <option value="difficulty">Sort: Difficulty (High to Low)</option>
                <option value="speed-desc">Sort: Base Speed (Fastest)</option>
                <option value="tr-asc">Sort: Terror Radius (Smallest)</option>
                <option value="name-asc">Sort: Name (A-Z)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800 transition-colors"
              title="Reset All Filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tier Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 border-t border-zinc-800/80">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 w-24">Tier:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {TIERS.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
                  selectedTier === tier
                    ? 'bg-[#FF4655] text-white shadow-[0_0_12px_rgba(255,70,85,0.4)]'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                )}
              >
                {tier === 'All' ? 'All Tiers' : `Tier ${tier}`}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 w-24">Difficulty:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setSelectedDiff(diff)}
                className={cn(
                  'px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer',
                  selectedDiff === diff
                    ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(147,51,234,0.4)]'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                )}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Playstyle Tag Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 w-24">Playstyle:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {PLAYSTYLES.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedPlaystyle(tag)}
                className={cn(
                  'px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer',
                  selectedPlaystyle === tag
                    ? 'bg-amber-500 text-zinc-950 font-bold shadow-[0_0_10px_rgba(245,158,11,0.4)]'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-zinc-400 font-mono px-1">
        <span>
          {t.common.showing} <strong className="text-white">{filteredKillers.length}</strong> {t.common.of}{' '}
          <strong className="text-zinc-300">{KILLERS.length}</strong> {t.common.killers}
        </span>
      </div>

      {/* Main Killer Render Area */}
      {filteredKillers.length === 0 ? (
        <div className="text-center py-20 rounded-2xl bg-[#14161D] border border-zinc-800">
          <p className="text-base text-zinc-400 font-medium mb-3">
            {lang === 'th' ? 'ไม่พบคิลเลอร์ที่ตรงกับเงื่อนไขที่เลือก' : 'No Killers match your active filters.'}
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-[#FF4655] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            {lang === 'th' ? 'รีเซ็ตตัวกรอง' : 'Reset Filters'}
          </button>
        </div>
      ) : viewMode === 'swimlanes' ? (
        <TierSwimlanes killers={filteredKillers} onSelectKiller={handleSelectKiller} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredKillers.map((killer) => (
            <KillerCard key={killer.id} killer={killer} onSelect={handleSelectKiller} />
          ))}
        </div>
      )}

      {/* Killer Tactical Modal */}
      <KillerModal
        killer={selectedKiller}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
