/* @layer renderer-components @kind logic */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { startNoticeFeed } from './start-notice-feed';

const listeners = new Set<(notice: OnlineNotice) => void>();
const feed: { stop: (() => void) | null } = { stop: null };

const tell = (notice: OnlineNotice): void => listeners.forEach((listener) => listener(notice));

const watchOnlineNotices = (listener: (notice: OnlineNotice) => void): (() => void) => {
  listeners.add(listener);
  feed.stop ??= startNoticeFeed(tell);
  return () => {
    listeners.delete(listener);
    if (listeners.size > 0) return;
    feed.stop?.();
    feed.stop = null;
  };
};

export { watchOnlineNotices };
