import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { BuildLoadout, SavedBuild } from '@/types/dbd';
import { PRESET_BUILDS } from '@/data/presetBuilds';
import { KILLERS } from '@/data/killers';

interface BuildState {
  loadout: BuildLoadout;
  savedBuilds: SavedBuild[];
  userUpvotes: Record<string, boolean>; // buildId -> boolean

  // Actions
  setKiller: (killerId: string | null) => void;
  setPerk: (index: number, perkId: string | null) => void;
  removePerk: (index: number) => void;
  setAddon: (index: number, addonId: string | null) => void;
  removeAddon: (index: number) => void;
  resetBuild: () => void;
  loadBuild: (loadout: BuildLoadout) => void;
  saveCurrentBuild: (title: string, description?: string, author?: string) => string;
  upvoteBuild: (buildId: string) => void;
}

export const useBuildStore = create<BuildState>()(
  persist(
    (set, get) => ({
      loadout: {
        killerId: 'k-nurse',
        perkIds: ['p-pain-res', 'p-lethal', 'p-nowhere-to-hide', 'p-deadlock'],
        addonIds: ['a-nurse-fragile-wheeze', 'a-nurse-heavy-panting'],
      },
      savedBuilds: PRESET_BUILDS,
      userUpvotes: {},

      setKiller: (killerId) => {
        set((state) => {
          // If killer changed, clear addons since addons are killer-specific
          const sameKiller = state.loadout.killerId === killerId;
          return {
            loadout: {
              ...state.loadout,
              killerId,
              addonIds: sameKiller ? state.loadout.addonIds : [null, null],
            },
          };
        });
      },

      setPerk: (index, perkId) => {
        set((state) => {
          const nextPerks = [...state.loadout.perkIds];
          // If perk is already in another slot, swap or remove from previous slot
          if (perkId) {
            const existingIdx = nextPerks.findIndex((p, i) => p === perkId && i !== index);
            if (existingIdx !== -1) {
              nextPerks[existingIdx] = null;
            }
          }
          nextPerks[index] = perkId;
          return {
            loadout: {
              ...state.loadout,
              perkIds: nextPerks,
            },
          };
        });
      },

      removePerk: (index) => {
        set((state) => {
          const nextPerks = [...state.loadout.perkIds];
          nextPerks[index] = null;
          return {
            loadout: {
              ...state.loadout,
              perkIds: nextPerks,
            },
          };
        });
      },

      setAddon: (index, addonId) => {
        set((state) => {
          const nextAddons = [...state.loadout.addonIds];
          if (addonId) {
            const existingIdx = nextAddons.findIndex((a, i) => a === addonId && i !== index);
            if (existingIdx !== -1) {
              nextAddons[existingIdx] = null;
            }
          }
          nextAddons[index] = addonId;
          return {
            loadout: {
              ...state.loadout,
              addonIds: nextAddons,
            },
          };
        });
      },

      removeAddon: (index) => {
        set((state) => {
          const nextAddons = [...state.loadout.addonIds];
          nextAddons[index] = null;
          return {
            loadout: {
              ...state.loadout,
              addonIds: nextAddons,
            },
          };
        });
      },

      resetBuild: () => {
        set({
          loadout: {
            killerId: null,
            perkIds: [null, null, null, null],
            addonIds: [null, null],
          },
        });
      },

      loadBuild: (loadout) => {
        set({ loadout });
      },

      saveCurrentBuild: (title, description, author = 'Anonymous Killer') => {
        const { loadout, savedBuilds } = get();
        if (!loadout.killerId) return '';

        const newId = `b-custom-${Date.now()}`;
        const newBuild: SavedBuild = {
          id: newId,
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          title,
          description,
          killerId: loadout.killerId,
          perkIds: loadout.perkIds.filter((p): p is string => Boolean(p)),
          addonIds: loadout.addonIds.filter((a): a is string => Boolean(a)),
          upvotes: 1,
          author,
          createdAt: new Date().toISOString().split('T')[0],
          tags: ['Custom Build'],
        };

        set({
          savedBuilds: [newBuild, ...savedBuilds],
        });

        return newId;
      },

      upvoteBuild: (buildId) => {
        set((state) => {
          const hasUpvoted = Boolean(state.userUpvotes[buildId]);
          const diff = hasUpvoted ? -1 : 1;

          const updatedBuilds = state.savedBuilds.map((b) =>
            b.id === buildId ? { ...b, upvotes: Math.max(0, b.upvotes + diff) } : b
          );

          return {
            savedBuilds: updatedBuilds,
            userUpvotes: {
              ...state.userUpvotes,
              [buildId]: !hasUpvoted,
            },
          };
        });
      },
    }),
    {
      name: 'entitys-codex-builds-v2',
      storage: createJSONStorage(() => localStorage),
      merge: (persistedState: any, currentState: BuildState) => {
        if (!persistedState) return currentState;
        const customBuilds = (persistedState.savedBuilds || []).filter(
          (b: SavedBuild) => b.id.startsWith('b-custom-')
        );
        // Merge preset builds with custom builds
        const mergedBuilds = [...customBuilds, ...PRESET_BUILDS];
        return {
          ...currentState,
          ...persistedState,
          savedBuilds: mergedBuilds,
        };
      },
    }
  )
);
