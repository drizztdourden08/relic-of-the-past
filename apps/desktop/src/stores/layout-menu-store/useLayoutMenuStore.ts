/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { LayoutMenuStore } from './layout-menu-store.type';

const useLayoutMenuStore = create<LayoutMenuStore>()((set) => ({
  quickOpen: false,
  failed: null,
  setQuickOpen: (quickOpen) => set({ quickOpen }),
  setFailed: (failed) => set({ failed }),
}));

export { useLayoutMenuStore };
