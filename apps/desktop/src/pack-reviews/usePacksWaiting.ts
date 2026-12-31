/* @layer renderer-app @kind hook */
import { useSettings } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { usePackReviewStore } from '@app/stores/pack-review-store';

const usePacksWaiting = (): number => {
  const { settings } = useSettings<AppSettings>();
  const waiting = usePackReviewStore((s) => (s.isReviewer ? s.waiting : 0));
  return settings.notifyPackReview ? waiting : 0;
};

export { usePacksWaiting };
