/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { SplitEditorStore } from './split-editor-store.type';

const useSplitEditorStore = create<SplitEditorStore>()((set) => ({
  open: false,
  show: () => set({ open: true }),
  hide: () => set({ open: false }),
}));

export { useSplitEditorStore };
