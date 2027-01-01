/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { FileSelectStore } from './file-select-store.type';

const useFileSelectStore = create<FileSelectStore>()((set) => ({
  glowingFileFairy: false,
  look: 'match',
  language: null,
  view: null,
  nameKeyboard: 'modern',
  keyboard: null,
  open: false,
  setLook: (look) => set({ look }),
  setLanguage: (language) => set({ language }),
  setNameKeyboard: (nameKeyboard) => set({ nameKeyboard }),
  setKeyboard: (keyboard) => set({ keyboard }),
  show: (view) => set({ view, open: true }),
  close: () => set({ open: false }),
}));

export { useFileSelectStore };
