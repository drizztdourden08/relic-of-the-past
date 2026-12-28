/* @layer renderer-lib @kind logic */
import type { SliceKind } from '@rotp/stream-views';
import { sameSlice } from './same-slice';
import type { FeedPort, SliceSender } from '../stream-feed.type';

const createSliceSender = (port: FeedPort): SliceSender => {
  const sent = new Map<SliceKind, object>();
  return {
    send: (kind, slice) => {
      if (sameSlice(sent.get(kind), slice)) return;
      sent.set(kind, slice);
      port.postMessage({ kind, slice, at: Date.now() });
    },
    forget: (kind) => {
      sent.delete(kind);
    },
  };
};

export { createSliceSender };
