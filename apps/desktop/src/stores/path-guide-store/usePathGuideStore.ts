/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import type { PathGuideShown, PathGuideState, PathNewsFacts } from './path-guide-store.type';

const NO_FACTS: PathNewsFacts = { screens: 0, palace: null };
const NOTHING: PathGuideShown = { target: null, news: 'none', ...NO_FACTS };

const usePathGuideStore = create<PathGuideState>((set) => ({
  ...NOTHING,
  asked: 0,
  ask: (target, isOpen) => set(({ target: before, asked }) => (before === target
    ? NOTHING
    : { target: isOpen ? target : null, news: isOpen ? 'looking' : 'not-yet', ...NO_FACTS, asked: asked + 1 })),
  tell: (news, facts = NO_FACTS) => set({ news, ...facts }),
  drop: () => set(NOTHING),
}));

export { usePathGuideStore };
