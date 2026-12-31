/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../../shadow-casting/area-tiles';
import { IS_GROUND, IS_HOME_GROUND } from './woods.constants';

const floodGround = ({ entries, width }: AreaPixels, open: Uint8Array, kinds: Uint8Array, isFromOpen = false): Uint8Array => {
  const ground = new Uint8Array(entries.length), waiting = new Int32Array(entries.length);
  const kindAt = (at: number): number => {
    const kind = kinds[entries[at] ?? 0] ?? 0;
    return kind === IS_GROUND && open[at] === 1 ? IS_HOME_GROUND : kind;
  };
  let count = 0;
  const reach = (at: number): void => {
    const kind = ground[at] === 0 ? kindAt(at) : 0;
    if (kind === 0) return;
    ground[at] = kind;
    waiting[count] = at;
    count += 1;
  };
  for (let at = 0; at < entries.length; at += 1) if (kindAt(at) === IS_HOME_GROUND && (!isFromOpen || open[at] === 1)) reach(at);
  while (count > 0) {
    count -= 1;
    const at = waiting[count] ?? 0, x = at % width;
    if (x > 0) reach(at - 1);
    if (x < width - 1) reach(at + 1);
    reach(at - width);
    reach(at + width);
  }
  return ground;
};

export { floodGround };
