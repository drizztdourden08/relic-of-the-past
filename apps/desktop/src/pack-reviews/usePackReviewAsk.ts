/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { selectSignedIn, useHubSessionStore } from '@app/stores/hub-session';
import { usePackReviewStore } from '@app/stores/pack-review-store';
import { ASK_EVERY_MS, FIRST_ASK_MS } from './pack-reviews.constants';

const usePackReviewAsk = (withCount: boolean, isGameLoading: boolean): void => {
  const signedIn = useHubSessionStore(selectSignedIn);
  const askedAt = usePackReviewStore((s) => s.askedAt);
  const ask = usePackReviewStore((s) => s.ask);
  const forget = usePackReviewStore((s) => s.forget);

  useEffect(() => {
    if (!signedIn) forget();
  }, [signedIn, forget]);

  useEffect(() => {
    if (!signedIn || isGameLoading) return undefined;
    const wait = Math.max(FIRST_ASK_MS, askedAt + ASK_EVERY_MS - Date.now());
    const timer = setTimeout(() => { void ask(withCount); }, wait);
    return () => clearTimeout(timer);
  }, [signedIn, isGameLoading, withCount, askedAt, ask]);
};

export { usePackReviewAsk };
