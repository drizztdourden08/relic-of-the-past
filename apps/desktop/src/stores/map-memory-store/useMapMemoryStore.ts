/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { MapMemoryState } from './map-memory-store.type';

const useMapMemoryStore = create<MapMemoryState>()((set) => ({
  memory: null,
  remember: (memory) => set((now) => (now.memory === memory ? now : { memory })),
}));

export { useMapMemoryStore };
