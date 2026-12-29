/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { NO_FACTS, NOTHING } from './path-guide-store.constants';
import type { PathGuideState } from './path-guide-store.type';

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
