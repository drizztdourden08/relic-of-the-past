/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { PlayerNamesState } from './player-names-store.type';

const usePlayerNamesStore = create<PlayerNamesState>((set) => ({
  isShown: true,
  names: [],
  setShown: (isShown) => set({ isShown }),
  setNames: (names) => set({ names }),
}));

export { usePlayerNamesStore };
