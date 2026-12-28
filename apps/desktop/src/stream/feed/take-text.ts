/* @layer renderer-app @kind logic */
import type { FeedDownload } from '@rotp/stream-views';
import { applySlice } from '../apply/apply-slice';
import { useStreamStore } from '../store/useStreamStore';
import { frameHub } from './frame-hub';

const takeText = (text: string): void => {
  const message = JSON.parse(text) as FeedDownload;
  const { takeSetup, takeSlice } = useStreamStore.getState();
  if ('setup' in message) {
    frameHub.restart();
    takeSetup(message.setup);
    return;
  }
  applySlice(message);
  takeSlice(message);
};

export { takeText };
