/* @layer renderer-app @kind hook */
import { useEffect, useRef } from 'react';
import { useSettings, useT } from '@drizztdourden08/brock-react';
import { toast } from '@drizztdourden08/tessera/composites';
import type { AppSettings } from '@app/settings.type';
import { openReviewPage } from './open-review-page';
import { PACKS_WAIT_TOAST_ID, PACKS_WAIT_TOAST_MS } from './pack-reviews.constants';
import { usePackReviewAsk } from './usePackReviewAsk';
import { usePacksWaiting } from './usePacksWaiting';

const usePackReviewNotice = (isGameLoading: boolean): void => {
  const t = useT();
  const { settings } = useSettings<AppSettings>();
  const waiting = usePacksWaiting();
  const told = useRef(0);
  usePackReviewAsk(settings.notifyPackReview, isGameLoading);

  useEffect(() => {
    const isNews = waiting > told.current;
    told.current = waiting;
    if (!isNews) return;
    toast({
      id: PACKS_WAIT_TOAST_ID,
      message: t('views-store:review.waiting', { count: waiting }),
      variant: 'info',
      duration: PACKS_WAIT_TOAST_MS,
      action: { label: t('views-store:review.open'), onSelect: openReviewPage },
    });
  }, [waiting, t]);
};

export { usePackReviewNotice };
