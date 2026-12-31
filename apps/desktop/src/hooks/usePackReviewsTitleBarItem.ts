/* @layer renderer-app @kind hook */
import { useT } from '@drizztdourden08/brock-react';
import type { TitleBarItemSpec } from '@drizztdourden08/brock-react';
import { openReviewPage, usePacksWaiting } from '@app/pack-reviews';

const usePackReviewsTitleBarItem = (): TitleBarItemSpec | null => {
  const t = useT();
  const waiting = usePacksWaiting();
  if (waiting === 0) return null;
  return {
    kind: 'status',
    label: t('views-store:review.waiting', { count: waiting }),
    icon: 'package',
    status: t('views-store:review.count', { count: waiting }),
    tone: 'info',
    onSelect: openReviewPage,
  };
};

export { usePackReviewsTitleBarItem };
