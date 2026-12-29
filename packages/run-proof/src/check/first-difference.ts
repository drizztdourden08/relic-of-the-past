/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import type { FrameSpan } from './frame-span.type';

const firstDifference = (recorded: Uint32Array, replayed: Uint32Array): FrameSpan | null => {
  for (let at = 0; at < recorded.length; at += CHECK_WORDS) {
    const frame = recorded[at + 1] ?? 0;
    if (recorded[at] !== replayed[at] || replayed[at + 1] !== frame) return { from: at === 0 ? 0 : (recorded[at + 1 - CHECK_WORDS] ?? 0), to: frame };
  }
  return null;
};

export { firstDifference };
