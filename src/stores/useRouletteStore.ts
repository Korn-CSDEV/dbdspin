import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { RouletteMode, RouletteResult, Killer, Perk, Addon } from '@/types/dbd';
import { generateRandomSeed, rollRoulette } from '@/lib/prng';

interface RouletteStoreState {
  mode: RouletteMode;
  currentSeed: string;
  selectedPresetId: string;
  isSpinning: boolean;
  currentRoll: RouletteResult | null;
  rollHistory: RouletteResult[];
  lockedSlots: {
    killer: boolean;
    perks: [boolean, boolean, boolean, boolean];
    addons: [boolean, boolean];
  };

  // Actions
  setMode: (mode: RouletteMode) => void;
  setSeed: (seed: string) => void;
  setSelectedPresetId: (id: string) => void;
  toggleLockKiller: () => void;
  toggleLockPerk: (index: number) => void;
  toggleLockAddon: (index: number) => void;
  spin: (customSeed?: string) => RouletteResult;
  loadFromSeed: (seed: string, mode?: RouletteMode) => RouletteResult;
  clearHistory: () => void;
}

export const useRouletteStore = create<RouletteStoreState>()(
  persist(
    (set, get) => ({
      mode: 'total-chaos',
      currentSeed: 'SEED-INIT88',
      selectedPresetId: 'preset-hex-master',
      isSpinning: false,
      currentRoll: null,
      rollHistory: [],
      lockedSlots: {
        killer: false,
        perks: [false, false, false, false],
        addons: [false, false],
      },

      setMode: (mode) => set({ mode }),
      setSeed: (currentSeed) => set({ currentSeed }),
      setSelectedPresetId: (selectedPresetId) => set({ selectedPresetId }),

      toggleLockKiller: () =>
        set((state) => ({
          lockedSlots: {
            ...state.lockedSlots,
            killer: !state.lockedSlots.killer,
          },
        })),

      toggleLockPerk: (index) =>
        set((state) => {
          const nextPerks = [...state.lockedSlots.perks] as [boolean, boolean, boolean, boolean];
          nextPerks[index] = !nextPerks[index];
          return {
            lockedSlots: {
              ...state.lockedSlots,
              perks: nextPerks,
            },
          };
        }),

      toggleLockAddon: (index) =>
        set((state) => {
          const nextAddons = [...state.lockedSlots.addons] as [boolean, boolean];
          nextAddons[index] = !nextAddons[index];
          return {
            lockedSlots: {
              ...state.lockedSlots,
              addons: nextAddons,
            },
          };
        }),

      spin: (customSeed) => {
        const state = get();
        const seedToUse = customSeed || generateRandomSeed();

        // Build locked items from current roll if locked
        const lockedState = {
          killer: state.lockedSlots.killer && state.currentRoll ? state.currentRoll.killer : null,
          perks: state.lockedSlots.perks.map((isLocked, idx) =>
            isLocked && state.currentRoll ? state.currentRoll.perks[idx] : null
          ),
          addons: state.lockedSlots.addons.map((isLocked, idx) =>
            isLocked && state.currentRoll ? state.currentRoll.addons[idx] : null
          ),
        };

        set({ isSpinning: true });

        const result = rollRoulette(seedToUse, state.mode, lockedState, state.selectedPresetId);

        set((prevState) => ({
          isSpinning: false,
          currentSeed: seedToUse,
          currentRoll: result,
          rollHistory: [result, ...prevState.rollHistory.slice(0, 19)], // keep last 20
        }));

        return result;
      },

      loadFromSeed: (seed, mode = 'total-chaos') => {
        const result = rollRoulette(seed, mode);
        set({
          currentSeed: seed,
          mode,
          currentRoll: result,
          isSpinning: false,
        });
        return result;
      },

      clearHistory: () => set({ rollHistory: [] }),
    }),
    {
      name: 'entitys-codex-roulette-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
