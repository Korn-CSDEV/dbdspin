'use client';

import React from 'react';
import { SynergyReport, PerkCategory } from '@/types/dbd';
import { getCategoryBadge } from '@/lib/utils';
import { Shield, Eye, Flame, Wrench, Skull, Activity, CheckCircle2 } from 'lucide-react';

interface SynergyMeterProps {
  report: SynergyReport;
}

const CATEGORIES: { key: PerkCategory; label: string; icon: React.ElementType }[] = [
  { key: 'Slowdown', label: 'Gen Slowdown', icon: Shield },
  { key: 'Info', label: 'Tracking & Info', icon: Eye },
  { key: 'Chase', label: 'Chase & Anti-Loop', icon: Flame },
  { key: 'Stealth', label: 'Stealth & Undetectable', icon: Activity },
  { key: 'Utility', label: 'Hex / Utility', icon: Wrench },
  { key: 'Endgame', label: 'Endgame Collapse', icon: Skull },
];

export function SynergyMeter({ report }: SynergyMeterProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-400 border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.3)]';
    if (score >= 60) return 'text-purple-400 border-purple-500/50 bg-purple-500/10 shadow-[0_0_20px_rgba(138,43,226,0.3)]';
    if (score >= 40) return 'text-amber-400 border-amber-500/50 bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.3)]';
    return 'text-rose-400 border-rose-500/50 bg-rose-500/10 shadow-[0_0_20px_rgba(244,63,94,0.3)]';
  };

  return (
    <div className="rounded-2xl bg-[#14161D] border border-[#FF4655]/20 p-5 shadow-xl space-y-5">
      {/* Header with Score & Style Verdict */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#FF4655] uppercase font-bold">
            Real-Time Synergy Engine
          </span>
          <h3 className="text-lg font-extrabold text-white">{report.styleVerdict}</h3>
          <p className="text-xs text-zinc-400">{report.verdictDescription}</p>
        </div>

        {/* Overall Score Badge */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-zinc-400 uppercase font-semibold block">Synergy Rating</span>
            <span className="text-xs text-zinc-300 font-medium">
              {report.totalCount}/4 Perks Selected
            </span>
          </div>
          <div
            className={`w-14 h-14 rounded-xl border flex flex-col items-center justify-center font-black transition-all ${getScoreColor(
              report.overallScore
            )}`}
          >
            <span className="text-xl leading-none">{report.overallScore}</span>
            <span className="text-[8px] tracking-tight uppercase font-mono mt-0.5">/ 100</span>
          </div>
        </div>
      </div>

      {/* Category Percentage Breakdown Bars */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400 uppercase">
          <span>Category Distribution</span>
          <span className="font-mono text-zinc-300">Balance Breakdown</span>
        </div>

        {CATEGORIES.map(({ key, label, icon: Icon }) => {
          const percent = report.percentages[key] || 0;
          const badge = getCategoryBadge(key);

          return (
            <div key={key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-medium text-zinc-300">
                  <Icon className={`w-3.5 h-3.5 ${badge.color}`} />
                  {label}
                </span>
                <span className="font-mono font-bold text-zinc-200">{percent}%</span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden border border-zinc-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${badge.barBg}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
