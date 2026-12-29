/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { BottleMarksState } from './bottle-marks-store.type';

const useBottleMarksStore = create<BottleMarksState>((set, get) => ({
  marks: [],
  setMarks: (marks) => {
    if (marks.length !== get().marks.length) set({ marks });
  },
}));

export { useBottleMarksStore };
