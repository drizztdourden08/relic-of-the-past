/* @layer shared-together @kind logic */
import { SNAP_PX } from './motion.constants';
import type { Snapshot } from './motion.type';
import { signedGap } from './signed-gap';

/** The way from one snapshot to the next, or null when it is a jump: a door, a warp, another room. */
const stepBetween = (from: Snapshot, to: Snapshot): { x: number; y: number } | null => {
  const x = signedGap(from.pose.x, to.pose.x);
  const y = signedGap(from.pose.y, to.pose.y);
  const jumps = Math.abs(x) > SNAP_PX || Math.abs(y) > SNAP_PX || ((from.pose.flags ^ to.pose.flags) & 2) !== 0;
  return jumps ? null : { x, y };
};

export { stepBetween };
