/* @layer bridge-wasm @kind logic */
import { onStreamerModeChanged } from '@app/hooks/on-streamer-mode-changed';
import { onCompletedChecksChanged } from '../tracker';
import { onFiredLocation } from './override-fire-registry';
import { onGiftsChanged } from './server-gifts';

const followCounts = (refresh: () => void): (() => void) => {
  let isWaiting = false;
  let isStopped = false;
  const refreshOnce = (): void => {
    if (isWaiting) return;
    isWaiting = true;
    queueMicrotask(() => {
      isWaiting = false;
      if (!isStopped) refresh();
    });
  };
  const unsubscribes = [
    onCompletedChecksChanged(refreshOnce), onFiredLocation(refreshOnce), onGiftsChanged(refreshOnce), onStreamerModeChanged(refreshOnce),
  ];
  return () => {
    isStopped = true;
    for (const unsubscribe of unsubscribes) unsubscribe();
  };
};

export { followCounts };
