'use client';

import React, { useState } from 'react';
import { Killer } from '@/types/dbd';
import { getTierColor, getDifficultyColor, getCategoryBadge, getRarityColor, cn } from '@/lib/utils';
import {
  X,
  Zap,
  Activity,
  Ruler,
  MapPin,
  Flame,
  ShieldAlert,
  Lightbulb,
  Hammer,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Sparkles,
  ArrowRight,
  Shield,
  Layers,
} from 'lucide-react';
import { useBuildStore } from '@/stores/useBuildStore';
import { useLanguageStore } from '@/stores/useLanguageStore';
import { TRANSLATIONS } from '@/data/translations';
import { getRecommendedBuildsForKiller, RecommendedBuild } from '@/data/killerBuilds';
import { PERKS } from '@/data/perks';
import { useRouter } from 'next/navigation';

interface KillerModalProps {
  killer: Killer | null;
  isOpen: boolean;
  onClose: () => void;
}

export function KillerModal({ killer, isOpen, onClose }: KillerModalProps) {
  const router = useRouter();
  const setKiller = useBuildStore((state) => state.setKiller);
  const setPerk = useBuildStore((state) => state.setPerk);
  const { lang } = useLanguageStore();
  const t = TRANSLATIONS[lang];

  const [activeBuildTab, setActiveBuildTab] = useState<number>(0);

  if (!isOpen || !killer) return null;

  const tierInfo = getTierColor(killer.tier);
  const diffClass = getDifficultyColor(killer.difficulty);
  const recommendedBuilds = getRecommendedBuildsForKiller(killer.id);

  const handleBuildWithKiller = () => {
    setKiller(killer.id);
    onClose();
    router.push('/builder');
  };

  const handleLoadRecommendedBuild = (build: RecommendedBuild) => {
    setKiller(killer.id);
    if (build.perkIds && build.perkIds.length > 0) {
      for (let i = 0; i < 4; i++) {
        setPerk(i, build.perkIds[i] || null);
      }
    }
    onClose();
    router.push('/builder');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#14161D] border border-[#FF4655]/30 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden max-h-[90vh] flex flex-col text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header / Banner */}
        <div className="relative h-48 sm:h-56 w-full bg-zinc-950 flex-shrink-0">
          <img
            src={killer.bannerUrl || killer.portraitUrl}
            alt={killer.alias}
            className="w-full h-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14161D] via-[#14161D]/50 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-zinc-300 hover:text-white border border-white/10 transition-colors z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Killer Main Title & Badges */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={cn(
                    'px-2.5 py-0.5 rounded text-xs font-extrabold tracking-wider uppercase border shadow-md',
                    tierInfo.badge,
                    tierInfo.glow
                  )}
                >
                  Tier {killer.tier}
                </span>
                <span className={cn('px-2.5 py-0.5 rounded text-xs font-semibold border', diffClass)}>
                  {t.difficulties[killer.difficulty as keyof typeof t.difficulties] || killer.difficulty}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-wide flex items-baseline gap-3 font-mono">
                {killer.alias}
                <span className="text-sm font-normal text-zinc-400 font-sans">({killer.name})</span>
              </h2>
            </div>

            {/* Quick Action Button */}
            <button
              onClick={handleBuildWithKiller}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF4655] hover:bg-[#ff2d3f] text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,70,85,0.4)] transition-all cursor-pointer hover:scale-105"
            >
              <Hammer className="w-4 h-4" /> {t.common.loadInBuilder}
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Base Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-900/80 p-3.5 rounded-xl border border-zinc-800 text-xs">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">{t.common.movementSpeed}</p>
                <p className="font-mono font-bold text-white text-sm">{killer.movementSpeed} m/s (115%)</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">{t.common.terrorRadius}</p>
                <p className="font-mono font-bold text-white text-sm">{killer.terrorRadius} Meters</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                <Ruler className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">{t.common.height}</p>
                <p className="font-bold text-white text-sm">{killer.height}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-zinc-400">{t.common.originRealm}</p>
                <p className="font-semibold text-white text-xs truncate max-w-[120px]" title={killer.realm}>
                  {killer.realm}
                </p>
              </div>
            </div>
          </div>

          {/* Power Section */}
          <div className="rounded-xl bg-zinc-900/50 p-4 border border-zinc-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#FF4655]" /> {t.common.power}
            </h4>
            <h3 className="text-base font-extrabold text-white mb-1.5">{killer.powerName}</h3>
            <p className="text-xs leading-relaxed text-zinc-300">{killer.powerDescription}</p>
          </div>

          {/* 3 RECOMMENDED META BUILDS SECTION */}
          <div className="rounded-2xl bg-gradient-to-b from-[#1a1726] to-[#12111a] p-4 sm:p-5 border border-purple-500/30 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-black text-white uppercase tracking-wider font-mono">
                    {t.common.recommendedBuilds}
                  </h4>
                  <span className="text-[11px] text-purple-300/80">
                    {lang === 'th' ? 'เลือกบิลด์เมต้าพร้อมใช้งาน โหลดเข้าตัวสร้างบิลด์ได้ทันที' : 'Curated competitive meta loadouts tested in high MMR'}
                  </span>
                </div>
              </div>

              {/* Build Tabs */}
              <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/5">
                {recommendedBuilds.map((b, idx) => (
                  <button
                    key={b.id}
                    onClick={() => setActiveBuildTab(idx)}
                    className={cn(
                      'px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer',
                      activeBuildTab === idx
                        ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(147,51,234,0.5)]'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    )}
                  >
                    Build #{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Build Showcase */}
            {recommendedBuilds[activeBuildTab] && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h5 className="font-extrabold text-base text-white">
                        {lang === 'th' ? recommendedBuilds[activeBuildTab].titleTh : recommendedBuilds[activeBuildTab].title}
                      </h5>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase">
                        {lang === 'th' ? recommendedBuilds[activeBuildTab].tagTh : recommendedBuilds[activeBuildTab].tag}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                      {lang === 'th' ? recommendedBuilds[activeBuildTab].strategyTh : recommendedBuilds[activeBuildTab].strategy}
                    </p>
                  </div>

                  <button
                    onClick={() => handleLoadRecommendedBuild(recommendedBuilds[activeBuildTab])}
                    className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(147,51,234,0.4)] hover:scale-105 transition-all cursor-pointer"
                  >
                    <Hammer className="w-3.5 h-3.5" />
                    <span>{lang === 'th' ? 'โหลดบิลด์นี้' : 'Load This Build'}</span>
                  </button>
                </div>

                {/* 4 Diamond Perks Display with Rich Hover Tooltips */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {recommendedBuilds[activeBuildTab].perks.map((perk, pIdx) => {
                    const fullPerk = PERKS.find(
                      (p) => p.name.toLowerCase() === perk.name.toLowerCase()
                    );
                    const categoryBadge = fullPerk ? getCategoryBadge(fullPerk.category) : null;

                    return (
                      <div
                        key={pIdx}
                        className="group/rec relative flex flex-col items-center p-3 rounded-xl bg-black/40 border border-purple-500/20 hover:border-purple-400/60 hover:bg-purple-950/20 transition-all text-center cursor-pointer"
                      >
                        <div className="w-14 h-14 rotate-45 rounded-lg bg-gradient-to-br from-[#701a75] to-[#2e1065] border border-purple-400/60 flex items-center justify-center shadow-md group-hover/rec:scale-110 transition-transform mb-2.5 overflow-hidden">
                          <img
                            src={perk.icon}
                            alt={perk.name}
                            className="-rotate-45 w-11 h-11 object-contain filter brightness-110"
                          />
                        </div>
                        <span className="text-[11px] font-bold text-zinc-200 line-clamp-1 group-hover/rec:text-purple-300">
                          {perk.name}
                        </span>

                        {/* Rich Hover Card / Popover Tooltip */}
                        <div className="invisible opacity-0 group-hover/rec:visible group-hover/rec:opacity-100 absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-72 sm:w-80 p-4 rounded-xl bg-zinc-950/95 backdrop-blur-xl border border-purple-500/50 shadow-[0_10px_35px_rgba(0,0,0,0.9)] transition-all duration-200 z-50 pointer-events-none text-left">
                          <div className="flex items-start gap-3 mb-2.5">
                            <div className="w-12 h-12 rotate-45 rounded-lg bg-purple-950/80 border border-purple-400 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                              <img src={perk.icon} alt={perk.name} className="-rotate-45 w-10 h-10 object-contain" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-black text-sm text-white tracking-wide">{perk.name}</h4>
                              <p className="text-[10px] text-zinc-400">
                                {fullPerk?.killerName || (lang === 'th' ? 'เปิร์คคิลเลอร์' : 'Killer Perk')}
                              </p>
                              {categoryBadge && (
                                <div className="flex items-center gap-1.5 mt-0.5">
                                  <span
                                    className={cn(
                                      'text-[10px] px-2 py-0.5 rounded-full border font-medium',
                                      categoryBadge.bg,
                                      categoryBadge.color,
                                      categoryBadge.border
                                    )}
                                  >
                                    {fullPerk ? (t.categories[fullPerk.category as keyof typeof t.categories] || fullPerk.category) : 'Perk'}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-2 font-normal">
                            {fullPerk?.description || 'Competitive killer perk providing tactical utility and trial disruption.'}
                          </p>

                          {/* Tooltip Arrow */}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-950/95" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Teachable Perks with Interactive Icon Display & Hover Tooltips */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-400" /> {t.common.teachables} ({lang === 'th' ? 'ชี้ที่รูปเพื่อดูรายละเอียด' : 'Hover for Details'})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {killer.teachables.map((perk, idx) => {
                const badge = getCategoryBadge(perk.category);
                const priorityColor =
                  perk.unlockPriority === 'S'
                    ? 'bg-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                    : perk.unlockPriority === 'A'
                    ? 'bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]'
                    : perk.unlockPriority === 'B'
                    ? 'bg-blue-500 text-white'
                    : 'bg-zinc-700 text-zinc-300';

                return (
                  <div
                    key={idx}
                    className="group/perk relative flex flex-col items-center p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-purple-500/50 hover:bg-zinc-900 transition-all duration-300 text-center cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                  >
                    {/* Perk Diamond Icon Container */}
                    <div className="relative mb-3 flex items-center justify-center">
                      <div className="w-20 h-20 rotate-45 rounded-xl bg-gradient-to-br from-[#701a75] via-[#4a044e] to-[#2e1065] border-2 border-purple-400/60 flex items-center justify-center shadow-[0_0_15px_rgba(192,38,211,0.35)] group-hover/perk:scale-110 group-hover/perk:border-purple-300 group-hover/perk:shadow-[0_0_25px_rgba(217,70,239,0.6)] transition-transform duration-300 overflow-hidden">
                        {perk.icon ? (
                          <img
                            src={perk.icon}
                            alt={perk.name}
                            className="-rotate-45 w-16 h-16 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110"
                          />
                        ) : (
                          <span className="-rotate-45 text-2xl font-black text-purple-200">?</span>
                        )}
                      </div>

                      {/* Unlock Priority Badge */}
                      <span
                        className={cn(
                          'absolute -top-1 -right-1 z-10 px-2 py-0.5 rounded-full text-[10px] font-black border border-white/20',
                          priorityColor
                        )}
                        title={`Unlock Priority: Tier ${perk.unlockPriority}`}
                      >
                        Tier {perk.unlockPriority}
                      </span>
                    </div>

                    {/* Perk Name */}
                    <h5 className="font-extrabold text-xs text-white group-hover/perk:text-purple-300 transition-colors line-clamp-1 mb-1">
                      {perk.name}
                    </h5>

                    {/* Category Badge */}
                    <span
                      className={cn(
                        'inline-flex text-[10px] px-2.5 py-0.5 rounded-full border font-semibold',
                        badge.bg,
                        badge.color,
                        badge.border
                      )}
                    >
                      {t.categories[perk.category as keyof typeof t.categories] || perk.category}
                    </span>

                    {/* Rich Hover Card / Popover Tooltip */}
                    <div className="invisible opacity-0 group-hover/perk:visible group-hover/perk:opacity-100 absolute bottom-full mb-3 left-1/2 -translate-x-1/2 w-72 sm:w-80 p-4 rounded-xl bg-zinc-950/95 backdrop-blur-xl border border-purple-500/50 shadow-[0_10px_35px_rgba(0,0,0,0.9)] transition-all duration-200 z-50 pointer-events-none text-left">
                      <div className="flex items-start gap-3 mb-2.5">
                        {perk.icon && (
                          <div className="w-12 h-12 rotate-45 rounded-lg bg-purple-950/80 border border-purple-400 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                            <img src={perk.icon} alt={perk.name} className="-rotate-45 w-10 h-10 object-contain" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-black text-sm text-white tracking-wide">{perk.name}</h4>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className={cn('text-[10px] px-2 py-0.5 rounded font-bold uppercase', priorityColor)}>
                              Priority {perk.unlockPriority}
                            </span>
                            <span className={cn('text-[10px] px-2 py-0.5 rounded-full border font-medium', badge.bg, badge.color, badge.border)}>
                              {t.categories[perk.category as keyof typeof t.categories] || perk.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-2 font-normal">
                        {perk.description}
                      </p>

                      {/* Tooltip Arrow */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-zinc-950/95" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Strengths & Weaknesses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Strengths */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2.5 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> {t.common.strengths}
              </h4>
              <ul className="space-y-2 text-xs text-zinc-300">
                {killer.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-2.5 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> {t.common.weaknesses}
              </h4>
              <ul className="space-y-2 text-xs text-zinc-300">
                {killer.weaknesses.map((weak, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tactical Tips / Counter-play */}
          <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-500/25">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4" /> {t.common.proTips}
            </h4>
            <ul className="space-y-1.5 text-xs text-zinc-300">
              {killer.tacticalTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">›</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-zinc-800/80 bg-zinc-900/60 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
          >
            {t.common.close}
          </button>

          <button
            onClick={handleBuildWithKiller}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-[#FF4655] hover:bg-[#ff2d3f] text-white font-bold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(255,70,85,0.4)] transition-all cursor-pointer hover:scale-105"
          >
            <Hammer className="w-4 h-4" /> {t.common.loadInBuilder}
          </button>
        </div>
      </div>
    </div>
  );
}
