/* @layer shared-run @kind logic */
import { CHECK_WORDS } from '../core/replay-counters.constants';
import type { CheckRow } from './check-row.type';

const checksOf = (words: Uint32Array): CheckRow[] => Array.from({ length: words.length / CHECK_WORDS }, (_unused, at) => {
  const [hash = 0, frame = 0, ms = 0] = words.subarray(at * CHECK_WORDS, (at + 1) * CHECK_WORDS);
  return { hash, frame, ms };
});

export { checksOf };
