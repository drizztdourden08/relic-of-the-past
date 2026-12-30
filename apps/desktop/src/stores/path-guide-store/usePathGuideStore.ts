/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { NO_FACTS, NOTHING } from './path-guide-store.constants';
import type { PathGuideShown, PathGuideState } from './path-guide-store.type';

const lookingFor = (target: string, trick: string | null = null): PathGuideShown => ({ target, trick, news: 'looking', ...NO_FACTS });

const usePathGuideStore = create<PathGuideState>((set) => ({
  ...NOTHING,
  asked: 0,
  sold: null,
  ask: (target, isOpen, trick) => set(({ target: before, asked, sold }) => {
    if (before === target) return sold === null || sold === target ? NOTHING : { ...lookingFor(sold), asked: asked + 1 };
    return { ...(isOpen ? lookingFor(target, trick) : { ...NOTHING, news: 'not-yet' }), asked: asked + 1 };
  }),
  sell: (target) => set(({ asked }) => ({ ...lookingFor(target), sold: target, asked: asked + 1 })),
  tell: (news, facts = NO_FACTS) => set({ news, ...facts }),
  drop: () => set({ ...NOTHING, sold: null }),
}));

export { usePathGuideStore };
