/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { SpriteAvailabilityStore } from './sprite-availability-store.type';

const useSpriteAvailabilityStore = create<SpriteAvailabilityStore>()((set) => ({
  romFile: null,
  available: false,
  pending: true,
  revision: 0,
  setAvailability: (romFile, available) => set({ romFile, available }),
  setPending: (pending) => set({ pending }),
  noteSpritesRewritten: () => set((state) => ({ revision: state.revision + 1 })),
}));

export { useSpriteAvailabilityStore };
