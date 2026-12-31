/* @layer renderer-stores @kind types */
import type { PackReviews } from '@app/ipc';

interface PackReviewStore extends PackReviews {
  askedAt: number;
  ask: (withCount: boolean) => Promise<void>;
  forget: () => void;
}

export type { PackReviewStore };
