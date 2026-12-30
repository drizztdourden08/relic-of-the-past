/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { TRACKER_DEFAULTS } from '@rotp/features';
import { NOTHING_TOLD } from './told-store.constants';
import type { ToldState } from './told-store.type';
import { withTold } from './with-told';

const useToldStore = create<ToldState>()((set) => ({
  ...NOTHING_TOLD,
  round: null,
  own: TRACKER_DEFAULTS.trackerHidesTo,
  open: (round, facts) => set({ ...facts, round }),
  add: (told) => set((state) => {
    const { named, kinds, looks, isFinished } = state;
    const before = { named, kinds, looks, isFinished };
    const after = withTold(before, told);
    return after === before ? state : after;
  }),
}));

export { useToldStore };
