/* @layer renderer-stores @kind hook */
import { create } from 'zustand';
import type { StreamStore } from '../stream.type';

const useStreamStore = create<StreamStore>()((set) => ({
  setup: null,
  slices: {},
  live: false,
  away: true,
  takeSetup: (setup) => set({ setup, away: false }),
  takeSlice: ({ kind, slice }) => set(({ slices }) => ({ slices: { ...slices, [kind]: slice } })),
  setLive: (live) => set({ live }),
  goAway: () => set({ slices: {}, away: true }),
}));

export { useStreamStore };
