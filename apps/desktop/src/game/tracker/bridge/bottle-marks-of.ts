/* @layer bridge-wasm @kind logic */
import { bottlesOf } from '@rotp/navigation';
import type { RawInventoryState } from '@rotp/navigation';
import { BOTTLE_MARKS } from './bottle-marks.constants';

const bottleMarksOf = (raw: RawInventoryState): readonly string[] =>
  BOTTLE_MARKS.slice(0, Math.max(bottlesOf(raw) - 1, 0));

export { bottleMarksOf };
