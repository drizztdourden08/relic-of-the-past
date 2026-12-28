/* @layer renderer-lib @kind logic */
import { GAP_ROOM } from './key-places.constants';
import type { AxisSpan } from './key-places.type';

const closedGaps = (spans: readonly AxisSpan[]): ((at: number) => number) => {
  const cuts: { from: number; by: number }[] = [];
  let end = 0;
  let room = 0;
  for (const { at, size } of [...spans].sort((a, b) => a.at - b.at)) {
    const spare = at - end - room;
    if (spare > 0) cuts.push({ from: at, by: spare });
    end = Math.max(end, at + size);
    room = GAP_ROOM;
  }
  return (at) => at - cuts.filter(({ from }) => from <= at).reduce((sum, { by }) => sum + by, 0);
};

export { closedGaps };
