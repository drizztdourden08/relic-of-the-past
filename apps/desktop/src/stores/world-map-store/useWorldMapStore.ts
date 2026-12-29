/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { WorldMapState } from './world-map-store.type';

const useWorldMapStore = create<WorldMapState>()((set) => ({
  look: null,
  cursor: null,
  side: null,
  lookAt: (look) => set({ look }),
  steerTo: (cursor) => set({ look: cursor, cursor }),
  dropCursor: () => set((now) => (now.cursor ? { cursor: null } : now)),
  showSide: (side) => set({ side }),
  reset: () => set({ look: null, cursor: null, side: null }),
}));

export { useWorldMapStore };
