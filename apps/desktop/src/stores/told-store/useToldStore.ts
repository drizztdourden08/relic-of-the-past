/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { TELLS_EVERYTHING } from '@rotp/randomizer';
import { NOTHING_TOLD } from './told-store.constants';
import type { ToldState } from './told-store.type';
import { withTold } from './with-told';

const useToldStore = create<ToldState>()((set) => ({
  ...NOTHING_TOLD,
  round: null,
  own: TELLS_EVERYTHING,
  open: (round, facts) => set({ ...facts, round }),
  add: (told) => set((state) => {
    const { named, kinds, looks, isFinished } = state;
    const before = { named, kinds, looks, isFinished };
    const after = withTold(before, told);
    return after === before ? state : after;
  }),
}));

export { useToldStore };
