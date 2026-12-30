/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { REACHED } from './woods.constants';

const floodGround = ({ entries, width }: AreaPixels, open: Uint8Array, isGround: Uint8Array): Uint8Array => {
  const seen = open.slice(), waiting = new Int32Array(entries.length);
  let count = 0;
  const reach = (at: number): void => {
    if (seen[at] !== 0 || isGround[entries[at] ?? 0] !== 1) return;
    seen[at] = REACHED;
    waiting[count] = at;
    count += 1;
  };
  const spread = (at: number): void => {
    const x = at % width;
    if (x > 0) reach(at - 1);
    if (x < width - 1) reach(at + 1);
    reach(at - width);
    reach(at + width);
  };
  for (let at = 0; at < open.length; at += 1) {
    const isEdge = open[at] === 1 && !(open[at - 1] === 1 && open[at + 1] === 1 && open[at - width] === 1 && open[at + width] === 1);
    if (isEdge) spread(at);
  }
  while (count > 0) {
    count -= 1;
    spread(waiting[count] ?? 0);
  }
  return seen;
};

export { floodGround };
