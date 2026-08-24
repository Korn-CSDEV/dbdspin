'use client';

import React, { useState, useMemo } from 'react';
import { SavedBuild } from '@/types/dbd';
import { useBuildStore } from '@/stores/useBuildStore';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import { KILLERS } from '@/data/killers';
import { PERKS } from '@/data/perks';
import {
  ThumbsUp,
  Hammer,
  Copy,
  Check,
  Sparkles,
  Search,
  ChevronDown,
  ChevronUp,
  Filter,
  Flame,
  Shield,
  Zap,
  Skull,
} from 'lucide-react';
import { getTierColor, getCategoryBadge, cn } from '@/lib/utils';

const TAG_FILTERS = [
  { id: 'All', labelEn: 'All Builds', labelTh: 'ทั้งหมด' },
  { id: 'Meta', labelEn: '🏆 Tournament Meta', labelTh: '🏆 เมต้าการแข่งขัน' },
  { id: 'Anti-Loop', labelEn: '⚡ Fast Chase / Anti-Loop', labelTh: '⚡ ไล่ล่า & ทำลายไม้' },
  { id: 'Slowdown', labelEn: '⏱️ Gen Lockdown', labelTh: '⏱️ ชะลอเครื่องขั้นสุด' },
  { id: 'Stealth', labelEn: '👻 Stealth / Ambush', labelTh: '👻 ซุ่มเงียบ & จั๊มสแกร์' },
  { id: 'Hex Heavy', labelEn: '🕯️ Hex Totem Curse', labelTh: '🕯️ เสาโทเทมคำสาป' },
  { id: 'Endgame', labelEn: '💀 Endgame Snowball', labelTh: '💀 ท้ายเกม & พลิกเกม' },
];

export function CommunityBuilds() {
  const { savedBuilds, loadBuild, upvoteBuild, userUpvotes } = useBuildStore();
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [selectedKillerId, setSelectedKillerId] = useState<string>('All');
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (build: SavedBuild) => {
    navigator.clipboard.writeText(window.location.origin + `/builder?loadout=${encodeURIComponent(build.slug)}`);
    setCopiedId(build.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleLoad = (build: SavedBuild) => {
    loadBuild({
      killerId: build.killerId,
      perkIds: [
        build.perkIds[0] || null,
        build.perkIds[1] || null,
        build.perkIds[2] || null,
        build.perkIds[3] || null,
      ],
      addonIds: [build.addonIds[0] || null, build.addonIds[1] || null],
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredBuilds = useMemo(() => {
    return savedBuilds.filter((build) => {
      // Search filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const killer = KILLERS.find((k) => k.id === build.killerId);
        const matchesTitle = build.title.toLowerCase().includes(q);
        const matchesDesc = build.description?.toLowerCase().includes(q) || false;
        const matchesKiller = killer ? (killer.alias.toLowerCase().includes(q) || killer.name.toLowerCase().includes(q)) : false;
        const matchesPerk = build.perkIds.some((pid) => {
          const perk = PERKS.find((p) => p.id === pid);
          return perk ? perk.name.toLowerCase().includes(q) : false;
        });
        const matchesTag = build.tags?.some((t) => t.toLowerCase().includes(q)) || false;

        if (!matchesTitle && !matchesDesc && !matchesKiller && !matchesPerk && !matchesTag) {
          return false;
        }
      }

      // Tag filter
      if (selectedTag !== 'All') {
        const hasTag = build.tags?.some((t) => t.toLowerCase().includes(selectedTag.toLowerCase()));
        if (!hasTag) return false;
      }

      // Killer filter
      if (selectedKillerId !== 'All' && build.killerId !== selectedKillerId) {
        return false;
      }

      return true;
    });
  }, [savedBuilds, search, selectedTag, selectedKillerId]);

  const displayedBuilds = isExpanded ? filteredBuilds : filteredBuilds.slice(0, 6);

  return (
    <div className="space-y-6 rounded-2xl bg-gradient-to-b from-[#14161D] to-[#0E1017] p-6 border border-zinc-800/90 shadow-2xl">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800/80 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#FF4655]/10 border border-[#FF4655]/30 text-[#FF4655] text-xs font-mono font-bold tracking-wider uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'th' ? `คลังบิลด์เมต้าสายแข่งขัน (${savedBuilds.length} บิลด์)` : `Competitive Meta Builds (${savedBuilds.length} Builds)`}
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-wide font-mono">
            {lang === 'th' ? 'บิลด์ยอดนิยมจากโปรเพลเยอร์ & คอมมูนิตี้' : 'Community & Tournament Meta Builds'}
          </h3>
          <p className="text-xs text-zinc-400">
            {lang === 'th'
              ? 'คัดสรรบิลด์เมต้าที่ผ่านการทดสอบในการแข่งขันและ High MMR พร้อมกดสวมใส่เข้าตัวสร้างบิลด์ได้ในคลิกเดียว'
              : 'Discover tournament-tested and high-synergy loadouts tested across high MMR'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-zinc-400">
            {lang === 'th' ? 'แสดง' : 'Showing'} <strong className="text-white">{displayedBuilds.length}</strong> / {filteredBuilds.length}
          </span>
        </div>
      </div>

      {/* Search & Multi-Filter Controls */}
      <div className="space-y-3 bg-black/40 p-3.5 rounded-xl border border-zinc-800">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          {/* Search Bar */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder={lang === 'th' ? 'ค้นหาบิลด์, คิลเลอร์, เปิร์ค (เช่น Nurse, Bamboozle, Pain Res)...' : 'Search builds by killer, perk, or playstyle...'}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#FF4655] transition-colors"
            />
          </div>

          {/* Killer Filter Dropdown */}
          <div className="w-full sm:w-56">
            <select
              value={selectedKillerId}
              onChange={(e) => setSelectedKillerId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-700/80 text-xs text-zinc-200 focus:outline-none focus:border-[#FF4655] cursor-pointer"
            >
              <option value="All">{lang === 'th' ? 'คิลเลอร์ทั้งหมด (All Killers)' : 'All Killers'}</option>
              {KILLERS.map((k) => (
                <option key={k.id} value={k.id}>
                  {k.alias} ({k.name})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {TAG_FILTERS.map((tag) => (
            <button
              key={tag.id}
              onClick={() => setSelectedTag(tag.id)}
              className={cn(
                'px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
                selectedTag === tag.id
                  ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(147,51,234,0.4)]'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-800'
              )}
            >
              {lang === 'th' ? tag.labelTh : tag.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Main Builds Grid */}
      {filteredBuilds.length === 0 ? (
        <div className="text-center py-12 bg-black/20 rounded-xl border border-zinc-800">
          <p className="text-sm text-zinc-400">
            {lang === 'th' ? 'ไม่พบบิลด์ที่ตรงกับคำค้นหา' : 'No meta builds match your active filters.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedBuilds.map((build) => {
            const killer = KILLERS.find((k) => k.id === build.killerId);
            const perks = build.perkIds.map((id) => PERKS.find((p) => p.id === id) || null);
            const hasUpvoted = Boolean(userUpvotes[build.id]);
            const tierInfo = killer ? getTierColor(killer.tier) : null;

            return (
              <div
                key={build.id}
                className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800 hover:border-[#FF4655]/40 transition-all shadow-lg flex flex-col justify-between hover:bg-zinc-900"
              >
                <div>
                  {/* Header with Killer info and Upvote */}
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-3">
                      {killer && (
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-zinc-700 bg-zinc-950 shrink-0">
                          <img src={killer.portraitUrl} alt={killer.alias} className="w-full h-full object-cover" />
                          <span
                            className={cn(
                              'absolute bottom-0 right-0 px-1 py-0.2 rounded-tl text-[8px] font-black uppercase',
                              tierInfo?.badge
                            )}
                          >
                            {killer.tier}
                          </span>
                        </div>
                      )}
                      <div>
                        <h4 className="font-extrabold text-sm text-white leading-tight">{build.title}</h4>
                        <p className="text-xs text-zinc-400">
                          {killer?.alias} • <span className="text-zinc-500 font-mono">by {build.author}</span>
                        </p>
                      </div>
                    </div>

                    {/* Upvote Button */}
                    <button
                      type="button"
                      onClick={() => upvoteBuild(build.id)}
                      className={cn(
                        'flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer shrink-0',
                        hasUpvoted
                          ? 'bg-[#FF4655]/20 text-[#FF4655] border-[#FF4655]/60 shadow-[0_0_10px_rgba(255,70,85,0.3)]'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:bg-zinc-800'
                      )}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{build.upvotes}</span>
                    </button>
                  </div>

                  {build.description && (
                    <p className="text-xs text-zinc-400 leading-relaxed mb-3 line-clamp-2">
                      {build.description}
                    </p>
                  )}

                  {/* 4 Diamond Perks with Non-Clipping Hover Tooltips */}
                  <div className="grid grid-cols-4 gap-2 mb-3 bg-black/40 p-2.5 rounded-xl border border-zinc-800/80">
                    {perks.map((p, idx) => {
                      if (!p) return null;
                      const badge = getCategoryBadge(p.category);

                      return (
                        <div
                          key={idx}
                          className="group/buildperk relative flex flex-col items-center justify-center p-1 rounded-lg hover:bg-zinc-800/40 transition-colors cursor-pointer"
                        >
                          <div className="w-10 h-10 rotate-45 rounded-lg bg-gradient-to-br from-[#701a75] to-[#2e1065] border border-purple-400/60 flex items-center justify-center shadow-md group-hover/buildperk:scale-110 transition-transform overflow-hidden">
                            {p.iconUrl ? (
                              <img
                                src={p.iconUrl}
                                alt={p.name}
                                className="-rotate-45 w-8 h-8 object-contain filter brightness-110"
                              />
                            ) : (
                              <span className="-rotate-45 text-xs font-bold text-purple-300">?</span>
                            )}
                          </div>
                          <span className="text-[10px] font-medium text-zinc-300 line-clamp-1 mt-2 text-center group-hover/buildperk:text-purple-300">
                            {p.name}
                          </span>

                          {/* Non-clipping Rich Floating Tooltip */}
                          <div
                            className={cn(
                              'invisible opacity-0 group-hover/buildperk:visible group-hover/buildperk:opacity-100 absolute bottom-full mb-2 w-64 sm:w-72 p-3.5 rounded-xl bg-zinc-950/98 backdrop-blur-xl border border-purple-500/60 shadow-[0_15px_40px_rgba(0,0,0,0.95)] transition-all duration-200 z-[999] pointer-events-none text-left',
                              idx === 0
                                ? 'left-0'
                                : idx === 3
                                ? 'right-0 left-auto'
                                : 'left-1/2 -translate-x-1/2'
                            )}
                          >
                            <div className="flex items-start gap-2.5 mb-2">
                              {p.iconUrl && (
                                <div className="w-9 h-9 rotate-45 rounded bg-purple-950 border border-purple-400 flex items-center justify-center shrink-0 overflow-hidden">
                                  <img src={p.iconUrl} alt={p.name} className="-rotate-45 w-8 h-8 object-contain" />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <h4 className="font-extrabold text-xs text-white leading-tight">{p.name}</h4>
                                <span className={cn('text-[9px] px-1.5 py-0.2 rounded-full border font-semibold mt-1 inline-block', badge.bg, badge.color, badge.border)}>
                                  {t.categories[p.category as keyof typeof t.categories] || p.category}
                                </span>
                              </div>
                            </div>
                            <p className="text-[11px] text-zinc-300 leading-snug border-t border-zinc-800/80 pt-1.5 font-normal">
                              {p.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-3 border-t border-zinc-800/80 text-xs">
                  <div className="flex flex-wrap items-center gap-1">
                    {build.tags?.slice(0, 3).map((tg) => (
                      <span
                        key={tg}
                        className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-[10px] text-zinc-400 font-medium"
                      >
                        {tg}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(build)}
                      className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer"
                      title={lang === 'th' ? 'คัดลอกลิงก์แชร์' : 'Copy Share Link'}
                    >
                      {copiedId === build.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleLoad(build)}
                      className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF4655] hover:bg-[#ff2d3f] text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md hover:scale-105"
                    >
                      <Hammer className="w-3.5 h-3.5" />
                      <span>{lang === 'th' ? 'สวมใส่บิลด์นี้' : 'Equip Loadout'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Show More / Expand Button */}
      {filteredBuilds.length > 6 && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg hover:scale-105"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                <span>{lang === 'th' ? '🔼 แสดงน้อยลง' : 'Show Less'}</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                <span>
                  {lang === 'th'
                    ? `🔽 ดูบิลด์เพิ่มเติมทั้งหมด (${filteredBuilds.length} บิลด์)`
                    : `View All Meta Builds (${filteredBuilds.length} Builds)`}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
