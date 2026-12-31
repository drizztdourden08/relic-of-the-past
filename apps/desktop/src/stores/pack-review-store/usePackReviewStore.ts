/* @layer renderer-stores @kind logic */
import { create } from 'zustand';
import { fetchPackReviews } from './fetch-pack-reviews';
import { NOTHING_ASKED } from './pack-review-store.constants';
import type { PackReviewStore } from './pack-review-store.type';

const usePackReviewStore = create<PackReviewStore>((set, get) => ({
  ...NOTHING_ASKED,
  ask: async (withCount) => {
    const askedAt = Date.now();
    set({ askedAt });
    const answer = await fetchPackReviews(withCount);
    if (get().askedAt === askedAt) set(answer);
  },
  forget: () => set(NOTHING_ASKED),
}));

export { usePackReviewStore };
