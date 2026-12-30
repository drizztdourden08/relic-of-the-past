/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { FileSelectStore } from './file-select-store.type';

const useFileSelectStore = create<FileSelectStore>()((set) => ({
  look: 'match',
  view: null,
  open: false,
  setLook: (look) => set({ look }),
  show: (view) => set({ view, open: true }),
  close: () => set({ open: false }),
}));

export { useFileSelectStore };
