/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { LightStageStore } from './light-stage-store.type';

const useLightStageStore = create<LightStageStore>((set) => ({
  tool: 'select',
  picture: 'light',
  selection: null,
  part: null,
  placing: null,
  brush: { mode: 'brush', level: 24, size: 1 },
  outlineInside: true,
  isGridShown: false,
  isOpenShown: true,
  view: { left: 0, top: 0, zoom: 0 },
  setTool: (tool) => set({ tool, placing: null }),
  setPicture: (picture) => set({ picture }),
  select: (selection, part = null) => set({ selection, part, placing: null }),
  setPart: (part) => set({ part }),
  setPlacing: (placing) => set({ placing, tool: 'select' }),
  setBrush: (patch) => set(({ brush }) => ({ brush: { ...brush, ...patch } })),
  setOutlineInside: (outlineInside) => set({ outlineInside }),
  toggleGrid: () => set(({ isGridShown }) => ({ isGridShown: !isGridShown })),
  toggleOpen: () => set(({ isOpenShown }) => ({ isOpenShown: !isOpenShown })),
  setView: (view) => set({ view }),
}));

export { useLightStageStore };
