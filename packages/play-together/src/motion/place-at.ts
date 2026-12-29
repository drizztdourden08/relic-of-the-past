/* @layer shared-together @kind logic */
import { PREDICT_MS } from './motion.constants';
import type { Snapshot } from './motion.type';
import { stepBetween } from './step-between';

interface Spot {
  shown: Snapshot;
  x: number;
  y: number;
}

/**
 * Where a player was at |time| of their own clock. Between two snapshots it is the point on the way; past the
 * newest one they are taken to keep walking for a short while, and then stand.
 */
const placeAt = (snapshots: readonly Snapshot[], time: number): Spot | null => {
  const after = snapshots.findIndex(({ at }) => at > time);
  const last = after === -1 ? snapshots.length - 1 : Math.max(after - 1, 0);
  const shown = snapshots[last];
  if (shown === undefined) return null;
  const { x, y } = shown.pose;
  const isPast = after === -1;
  const from = isPast ? snapshots[last - 1] : shown;
  const to = isPast ? shown : snapshots[after];
  if (from === undefined || to === undefined || time <= shown.at) return { shown, x, y };
  const step = stepBetween(from, to);
  if (step === null) return { shown, x, y };
  const share = Math.min(time - shown.at, isPast ? PREDICT_MS : Infinity) / (to.at - from.at);
  return { shown, x: x + step.x * share, y: y + step.y * share };
};

export { placeAt };
export type { Spot };
