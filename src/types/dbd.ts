export type KillerTier = 'S' | 'A' | 'B' | 'C' | 'D';
export type KillerDifficulty = 'Easy' | 'Intermediate' | 'Hard' | 'Master';
export type PlaystyleTag = 'Chase' | 'Map Pressure' | 'Stealth' | 'Setup/Trap' | 'Ranged' | 'Mobility' | 'Hit & Run' | 'Insta-Down' | 'Utility' | 'Info' | 'Slowdown';
export type PerkCategory = 'Slowdown' | 'Info' | 'Chase' | 'Utility' | 'Endgame' | 'Stealth';
export type PerkRarity = 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Ultra Rare';
export type AddonRarity = 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Ultra Rare';

export interface TeachablePerkRef {
  name: string;
  unlockPriority: 'S' | 'A' | 'B' | 'C' | 'D';
  description: string;
  category: PerkCategory;
  rarity: PerkRarity;
  icon?: string;
}

export interface Killer {
  id: string;
  slug: string;
  name: string;
  alias: string; // e.g. "The Nurse", "The Mastermind"
  tier: KillerTier;
  difficulty: KillerDifficulty;
  movementSpeed: number; // in m/s (e.g. 4.6, 3.85, 4.4)
  terrorRadius: number; // in meters (e.g. 32, 24, 40)
  height: 'Short' | 'Average' | 'Tall';
  realm: string;
  powerName: string;
  powerDescription: string;
  playstyleTags: PlaystyleTag[];
  portraitUrl: string;
  bannerUrl: string;
  teachables: TeachablePerkRef[];
  strengths: string[];
  weaknesses: string[];
  tacticalTips: string[];
}

export interface Perk {
  id: string;
  slug: string;
  name: string;
  killerId?: string; // Optional: empty if general perk
  killerName?: string;
  category: PerkCategory;
  rarity: PerkRarity;
  iconUrl?: string;
  description: string;
  synergyTags: string[];
  unlockPriority?: 'S' | 'A' | 'B' | 'C' | 'D';
}

export interface Addon {
  id: string;
  slug: string;
  killerId: string;
  name: string;
  rarity: AddonRarity;
  description: string;
  iconUrl?: string;
  mechanicType?: 'Cooldown' | 'Duration' | 'Aura' | 'Debuff' | 'Lethality' | 'Power Modifier' | 'Info' | 'Utility' | 'Speed' | 'Range';
}

export interface BuildLoadout {
  killerId: string | null;
  perkIds: (string | null)[]; // length 4
  addonIds: (string | null)[]; // length 2
}

export interface SynergyReport {
  percentages: {
    Slowdown: number;
    Info: number;
    Chase: number;
    Utility: number;
    Endgame: number;
    Stealth: number;
  };
  totalCount: number;
  overallScore: number; // 0 to 100
  styleVerdict: string;
  verdictDescription: string;
  warnings: string[];
  recommendations: string[];
  activeSynergies: string[];
}

export interface SavedBuild {
  id: string;
  slug: string;
  title: string;
  description?: string;
  killerId: string;
  perkIds: string[];
  addonIds: string[];
  upvotes: number;
  author: string;
  createdAt: string;
  tags?: string[];
}

export interface StreamerChallenge {
  id: string;
  title: string;
  ruleText: string;
  difficultyLevel: 'Merciful' | 'Grueling' | 'Nightmare' | 'Impossible';
  category: 'Restriction' | 'Objective' | 'Playstyle' | 'Meme';
}

export interface ThemedPreset {
  id: string;
  title: string;
  description: string;
  killerSlug?: string;
  recommendedPerks: string[];
  recommendedAddons?: string[];
  icon: string;
  lore: string;
}

export type RouletteMode = 'total-chaos' | 'themed-nightmare' | 'streamer-handicap';

export interface RouletteResult {
  seed: string;
  timestamp: number;
  killer: Killer;
  perks: (Perk | null)[];
  addons: (Addon | null)[];
  challenge?: StreamerChallenge;
  preset?: ThemedPreset;
  mode: RouletteMode;
}
