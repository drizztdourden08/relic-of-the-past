/* @layer shared-together @kind logic */
import { SLOTS } from './enemies.constants';
import { isProbe } from './is-probe';
import { slotPlace } from './slot-place';

const farthestJump = (before: Uint8Array, after: Uint8Array): number =>
  Math.max(0, ...Array.from({ length: SLOTS }, (_, slot) => {
    const [was, is] = [slotPlace(before, slot), slotPlace(after, slot)];
    if (was === null || is === null || isProbe(before, slot) || isProbe(after, slot)) return 0;
    return Math.hypot(is.x - was.x, is.y - was.y);
  }));

export { farthestJump };
