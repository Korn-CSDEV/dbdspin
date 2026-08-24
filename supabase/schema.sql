-- =========================================================
-- Dead by Daylight: Entity's Codex Database Schema
-- Compatible with Supabase PostgreSQL (Strict UUID + Foreign Keys)
-- =========================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. KILLERS TABLE
CREATE TABLE IF NOT EXISTS killers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  alias VARCHAR(100) NOT NULL,
  tier VARCHAR(5) NOT NULL CHECK (tier IN ('S', 'A', 'B', 'C', 'D')),
  difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('Easy', 'Intermediate', 'Hard', 'Master')),
  movement_speed NUMERIC(4,2) NOT NULL DEFAULT 4.6,
  terror_radius INT NOT NULL DEFAULT 32,
  height VARCHAR(20) NOT NULL DEFAULT 'Average',
  realm VARCHAR(150),
  power_name VARCHAR(150) NOT NULL,
  power_description TEXT,
  playstyle_tags TEXT[] DEFAULT '{}',
  portrait_url TEXT,
  banner_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. PERKS TABLE
CREATE TABLE IF NOT EXISTS perks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  killer_id UUID REFERENCES killers(id) ON DELETE SET NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('Slowdown', 'Info', 'Chase', 'Utility', 'Endgame')),
  rarity VARCHAR(20) NOT NULL CHECK (rarity IN ('Common', 'Uncommon', 'Rare', 'Very Rare', 'Ultra Rare')),
  unlock_priority VARCHAR(5) CHECK (unlock_priority IN ('S', 'A', 'B', 'C', 'D')),
  icon_url TEXT,
  description TEXT NOT NULL,
  synergy_tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. ADDONS TABLE
CREATE TABLE IF NOT EXISTS addons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(100) NOT NULL,
  killer_id UUID NOT NULL REFERENCES killers(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  rarity VARCHAR(20) NOT NULL CHECK (rarity IN ('Common', 'Uncommon', 'Rare', 'Very Rare', 'Ultra Rare')),
  description TEXT NOT NULL,
  mechanic_type VARCHAR(50),
  icon_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  CONSTRAINT unique_killer_addon UNIQUE (killer_id, slug)
);

-- 4. BUILDS TABLE (Community & Saved Builds)
CREATE TABLE IF NOT EXISTS builds (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug VARCHAR(150) UNIQUE NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  killer_id UUID NOT NULL REFERENCES killers(id) ON DELETE CASCADE,
  perk_ids UUID[] NOT NULL DEFAULT '{}',
  addon_ids UUID[] NOT NULL DEFAULT '{}',
  upvotes INT NOT NULL DEFAULT 0,
  author VARCHAR(100) NOT NULL DEFAULT 'Anonymous Fog Walker',
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. CHALLENGES TABLE (Streamer & Chaos Modifiers)
CREATE TABLE IF NOT EXISTS challenges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(150) NOT NULL,
  rule_text TEXT NOT NULL,
  difficulty_level VARCHAR(20) NOT NULL CHECK (difficulty_level IN ('Merciful', 'Grueling', 'Nightmare', 'Impossible')),
  category VARCHAR(50) NOT NULL DEFAULT 'Restriction',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Indexes for lightning fast lookups
CREATE INDEX IF NOT EXISTS idx_killers_tier ON killers(tier);
CREATE INDEX IF NOT EXISTS idx_killers_difficulty ON killers(difficulty);
CREATE INDEX IF NOT EXISTS idx_perks_category ON perks(category);
CREATE INDEX IF NOT EXISTS idx_addons_killer_id ON addons(killer_id);
CREATE INDEX IF NOT EXISTS idx_builds_killer_id ON builds(killer_id);
CREATE INDEX IF NOT EXISTS idx_builds_upvotes ON builds(upvotes DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE killers ENABLE ROW LEVEL SECURITY;
ALTER TABLE perks ENABLE ROW LEVEL SECURITY;
ALTER TABLE addons ENABLE ROW LEVEL SECURITY;
ALTER TABLE builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenges ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Allow public read access on killers" ON killers FOR SELECT USING (true);
CREATE POLICY "Allow public read access on perks" ON perks FOR SELECT USING (true);
CREATE POLICY "Allow public read access on addons" ON addons FOR SELECT USING (true);
CREATE POLICY "Allow public read access on builds" ON builds FOR SELECT USING (true);
CREATE POLICY "Allow public insert on builds" ON builds FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update upvotes on builds" ON builds FOR UPDATE USING (true);
CREATE POLICY "Allow public read access on challenges" ON challenges FOR SELECT USING (true);
