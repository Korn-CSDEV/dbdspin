'use client';

import React from 'react';
import { SynergyReport } from '@/types/dbd';
import { Sparkles, AlertTriangle, Lightbulb, CheckCircle2, Flame } from 'lucide-react';

interface TacticalAdvisorProps {
  report: SynergyReport;
}

export function TacticalAdvisor({ report }: TacticalAdvisorProps) {
  return (
    <div className="space-y-4">
      {/* Active Synergies Card */}
      {report.activeSynergies.length > 0 && (
        <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-4 shadow-lg">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Active Perk Synergies ({report.activeSynergies.length})
          </h4>
          <div className="space-y-2">
            {report.activeSynergies.map((synergy, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-emerald-900/30 border border-emerald-500/20 text-xs text-emerald-200 leading-relaxed font-medium"
              >
                {synergy}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Warnings Card */}
      {report.warnings.length > 0 && (
        <div className="rounded-2xl bg-rose-950/20 border border-rose-500/30 p-4 shadow-lg">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-400 mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Tactical Warnings & Vulnerabilities
          </h4>
          <div className="space-y-2">
            {report.warnings.map((warning, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-lg bg-rose-900/30 border border-rose-500/20 text-xs text-rose-200 leading-relaxed"
              >
                {warning}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations Card */}
      {report.recommendations.length > 0 && (
        <div className="rounded-2xl bg-amber-950/20 border border-amber-500/30 p-4 shadow-lg">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4" /> Advisor Recommendations
          </h4>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {report.recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">›</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
