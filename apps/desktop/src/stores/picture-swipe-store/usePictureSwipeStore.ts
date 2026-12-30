/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { PictureSwipeStore, SwipeWord } from './picture-swipe-store.type';

const wordAfter = (word: SwipeWord | null, says: SwipeWord['says']): SwipeWord => ({ says, nth: (word?.nth ?? 0) + 1 });

const usePictureSwipeStore = create<PictureSwipeStore>((set) => ({
  target: 'improved',
  isMoving: false,
  hasRest: false,
  word: null,
  turn: () => set(({ target, word }) => {
    const next = target === 'improved' ? 'original' : 'improved';
    return { target: next, isMoving: true, hasRest: false, word: wordAfter(word, next) };
  }),
  settle: () => set(({ target }) => ({ isMoving: false, hasRest: target === 'original' })),
  sayNothingOn: () => set(({ word }) => ({ word: wordAfter(word, 'nothing-on') })),
  reset: () => set({ target: 'improved', isMoving: false, hasRest: false, word: null }),
}));

export { usePictureSwipeStore };
