/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { NEAREST, WHOLE_FLOOR } from './map-page-store.constants';
import type { MapPageState } from './map-page-store.type';

const useMapPageStore = create<MapPageState>()((set) => ({
  floor: null,
  room: null,
  zoom: WHOLE_FLOOR,
  shown: { floor: 0, floors: [] },
  showFloor: (floor) => set({ floor }),
  lookAt: (room) => set({ room }),
  noteShown: (shown) => set({ shown }),
  zoomTo: (zoom) => set({ zoom: Math.min(NEAREST, Math.max(WHOLE_FLOOR, zoom)) }),
  reset: () => set({ floor: null, room: null, zoom: WHOLE_FLOOR }),
}));

export { useMapPageStore };
