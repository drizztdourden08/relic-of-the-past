/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { firstLanding } from './first-landing';
import type { WorldMapState } from './world-map-store.type';

const useWorldMapStore = create<WorldMapState>()((set) => ({
  look: null,
  cursor: null,
  side: null,
  here: 'light',
  landing: null,
  landings: { light: [], dark: [] },
  lookAt: (look) => set({ look }),
  steerTo: (cursor) => set({ look: cursor, cursor }),
  dropCursor: () => set((now) => (now.cursor ? { cursor: null } : now)),
  standIn: (here) => set({ here }),
  showSide: (side) => set({ side }),
  askLanding: (landings, here) => set(firstLanding(landings, here)),
  chooseLanding: (landing, side = null) => set({ landing, side, look: null, cursor: null }),
  reset: () => set({ look: null, cursor: null, side: null }),
}));

export { useWorldMapStore };
