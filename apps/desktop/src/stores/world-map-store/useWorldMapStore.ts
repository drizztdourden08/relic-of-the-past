/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { WorldMapState } from './world-map-store.type';

const useWorldMapStore = create<WorldMapState>()((set) => ({
  look: null,
  cursor: null,
  side: null,
  here: 'light',
  landing: null,
  lookAt: (look) => set({ look }),
  steerTo: (cursor) => set({ look: cursor, cursor }),
  dropCursor: () => set((now) => (now.cursor ? { cursor: null } : now)),
  standIn: (here) => set({ here }),
  showSide: (side) => set({ side }),
  chooseLanding: (landing) => set({ landing, look: null, cursor: null, side: null }),
  reset: () => set({ look: null, cursor: null, side: null }),
}));

export { useWorldMapStore };
