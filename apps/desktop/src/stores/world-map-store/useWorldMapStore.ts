/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { WorldMapState } from './world-map-store.type';

const useWorldMapStore = create<WorldMapState>()((set) => ({
  look: null,
  lookAt: (look) => set({ look }),
}));

export { useWorldMapStore };
