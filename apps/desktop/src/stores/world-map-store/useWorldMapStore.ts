/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { MOST_PINS } from './world-map-store.constants';
import type { WorldMapState } from './world-map-store.type';

const useWorldMapStore = create<WorldMapState>()((set) => ({
  look: null,
  pins: [],
  lookAt: (look) => set({ look }),
  togglePin: (spot, reach) => set(({ pins }) => {
    const others = pins.filter(({ x, y }) => Math.hypot(x - spot.x, y - spot.y) > reach);
    return { pins: others.length < pins.length ? others : [...pins, spot].slice(-MOST_PINS) };
  }),
}));

export { useWorldMapStore };
