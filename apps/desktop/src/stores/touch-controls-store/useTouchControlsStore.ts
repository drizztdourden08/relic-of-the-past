/* @layer renderer-app @kind hook */
import { create } from 'zustand';
import type { TouchControlsState } from './touch-controls-store.type';

const useTouchControlsStore = create<TouchControlsState>()((set) => ({
  editing: false,
  menuOpen: false,
  covers: 0,
  dressed: [],
  taps: null,
  setEditing: (editing) => set({ editing }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  addCover: () => {
    set(({ covers }) => ({ covers: covers + 1 }));
    return () => set(({ covers }) => ({ covers: covers - 1 }));
  },
  setDressed: (dressed) => set({ dressed }),
  setTaps: (taps) => set({ taps }),
}));

export { useTouchControlsStore };
