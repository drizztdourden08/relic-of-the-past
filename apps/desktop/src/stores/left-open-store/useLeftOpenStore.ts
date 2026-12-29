/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { LeftOpenState } from './left-open-store.type';

const useLeftOpenStore = create<LeftOpenState>((set, get) => ({
  checkIds: new Set(),
  setCheckIds: (next) => {
    const { checkIds } = get();
    if (next.length !== checkIds.size || next.some((id) => !checkIds.has(id))) set({ checkIds: new Set(next) });
  },
}));

export { useLeftOpenStore };
