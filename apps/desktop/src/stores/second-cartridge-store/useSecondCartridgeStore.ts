/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { SecondCartridgeStore } from './second-cartridge-store.type';

const useSecondCartridgeStore = create<SecondCartridgeStore>()((set) => ({
  isImported: false,
  setImported: (isImported) => set({ isImported }),
}));

export { useSecondCartridgeStore };
