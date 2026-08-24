import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getRarityColor(rarity: string) {
  switch (rarity) {
    case 'Ultra Rare':
      return {
        text: 'text-pink-500',
        bg: 'bg-pink-950/40',
        border: 'border-pink-500',
        glow: 'rgba(236, 72, 153, 0.6)',
        hex: '#EC4899',
      };
    case 'Very Rare':
      return {
        text: 'text-purple-400',
        bg: 'bg-purple-950/40',
        border: 'border-purple-500',
        glow: 'rgba(138, 43, 226, 0.6)',
        hex: '#8A2BE2',
      };
    case 'Rare':
      return {
        text: 'text-emerald-400',
        bg: 'bg-emerald-950/40',
        border: 'border-emerald-500',
        glow: 'rgba(16, 185, 129, 0.6)',
        hex: '#10B981',
      };
    case 'Uncommon':
      return {
        text: 'text-amber-400',
        bg: 'bg-amber-950/40',
        border: 'border-amber-500',
        glow: 'rgba(245, 158, 11, 0.6)',
        hex: '#F59E0B',
      };
    case 'Common':
    default:
      return {
        text: 'text-slate-400',
        bg: 'bg-slate-900/40',
        border: 'border-slate-600',
        glow: 'rgba(148, 163, 184, 0.4)',
        hex: '#94A3B8',
      };
  }
}

export function getTierColor(tier: string) {
  switch (tier) {
    case 'S':
      return {
        badge: 'bg-red-500/20 text-red-400 border-red-500',
        glow: 'shadow-[0_0_15px_rgba(255,70,85,0.4)]',
        accent: '#FF4655',
      };
    case 'A':
      return {
        badge: 'bg-purple-500/20 text-purple-400 border-purple-500',
        glow: 'shadow-[0_0_15px_rgba(138,43,226,0.35)]',
        accent: '#8A2BE2',
      };
    case 'B':
      return {
        badge: 'bg-blue-500/20 text-blue-400 border-blue-500',
        glow: 'shadow-[0_0_15px_rgba(59,130,246,0.35)]',
        accent: '#3B82F6',
      };
    case 'C':
      return {
        badge: 'bg-amber-500/20 text-amber-400 border-amber-500',
        glow: 'shadow-[0_0_15px_rgba(245,158,11,0.35)]',
        accent: '#F59E0B',
      };
    case 'D':
    default:
      return {
        badge: 'bg-zinc-500/20 text-zinc-400 border-zinc-500',
        glow: 'shadow-[0_0_15px_rgba(161,161,170,0.25)]',
        accent: '#71717A',
      };
  }
}

export function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case 'Easy':
      return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
    case 'Intermediate':
      return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    case 'Hard':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/30';
    case 'Master':
      return 'text-red-500 bg-red-500/10 border-red-500/30 animate-pulse';
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/30';
  }
}

export function getCategoryBadge(category: string) {
  switch (category) {
    case 'Slowdown':
      return {
        color: 'text-amber-400',
        bg: 'bg-amber-500/15',
        border: 'border-amber-500/40',
        barBg: 'bg-amber-500',
        glow: 'shadow-[0_0_10px_rgba(245,158,11,0.5)]',
      };
    case 'Info':
      return {
        color: 'text-cyan-400',
        bg: 'bg-cyan-500/15',
        border: 'border-cyan-500/40',
        barBg: 'bg-cyan-400',
        glow: 'shadow-[0_0_10px_rgba(34,211,238,0.5)]',
      };
    case 'Chase':
      return {
        color: 'text-rose-400',
        bg: 'bg-rose-500/15',
        border: 'border-rose-500/40',
        barBg: 'bg-rose-500',
        glow: 'shadow-[0_0_10px_rgba(244,63,94,0.5)]',
      };
    case 'Utility':
      return {
        color: 'text-purple-400',
        bg: 'bg-purple-500/15',
        border: 'border-purple-500/40',
        barBg: 'bg-purple-500',
        glow: 'shadow-[0_0_10px_rgba(168,85,247,0.5)]',
      };
    case 'Endgame':
      return {
        color: 'text-red-500',
        bg: 'bg-red-500/15',
        border: 'border-red-500/40',
        barBg: 'bg-red-600',
        glow: 'shadow-[0_0_10px_rgba(239,68,68,0.6)]',
      };
    case 'Stealth':
      return {
        color: 'text-emerald-400',
        bg: 'bg-emerald-500/15',
        border: 'border-emerald-500/40',
        barBg: 'bg-emerald-500',
        glow: 'shadow-[0_0_10px_rgba(16,185,129,0.5)]',
      };
    default:
      return {
        color: 'text-slate-400',
        bg: 'bg-slate-500/15',
        border: 'border-slate-500/40',
        barBg: 'bg-slate-500',
        glow: 'none',
      };
  }
}
