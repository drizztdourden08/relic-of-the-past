/* @layer bridge-wasm @kind logic */
import type { RawInventoryState } from '@rotp/navigation';
import { BOTTLE_MARKS } from './bottle-marks.constants';

const bottleMarksOf = ({ bottle1, bottle2, bottle3, bottle4 }: RawInventoryState): readonly string[] => {
  const bottles = [bottle1, bottle2, bottle3, bottle4].filter((content) => content > 0).length;
  return BOTTLE_MARKS.slice(0, Math.max(bottles - 1, 0));
};

export { bottleMarksOf };
