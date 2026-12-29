/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { PathGuideState } from './path-guide-store.type';

const usePathGuideStore = create<PathGuideState>((set) => ({
  target: null,
  news: 'none',
  screens: 0,
  asked: 0,
  ask: (target, isOpen) => set(({ target: before, asked }) => (before === target
    ? { target: null, news: 'none', screens: 0 }
    : { target: isOpen ? target : null, news: isOpen ? 'looking' : 'not-yet', screens: 0, asked: asked + 1 })),
  tell: (news, screens = 0) => set({ news, screens }),
  drop: () => set({ target: null, news: 'none', screens: 0 }),
}));

export { usePathGuideStore };
